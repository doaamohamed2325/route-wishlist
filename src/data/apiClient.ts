import { BASE_URL, EMAIL, PASSWORD } from '../core/config';
import { AppError } from '../core/AppError';

let token = '';

async function send(path: string, method = 'GET', body?: object) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(BASE_URL + path, {
      method,
      headers: { 'Content-Type': 'application/json', token },
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    const json = await response.json().catch(() => null);

    if (!response.ok) {
      if (response.status === 401) token = '';
      throw new AppError(json?.message ?? `Server error (${response.status})`);
    }
    if (!json) throw new AppError('Invalid response from server.');
    return json;
  } catch (error) {
    if (error instanceof AppError) throw error;
    if (controller.signal.aborted) throw new AppError('The request took too long.');
    throw new AppError('No internet connection.');
  } finally {
    clearTimeout(timer);
  }
}

export async function api(path: string, method = 'GET', body?: object) {
  if (!token) {
    const login = await send('/auth/signin', 'POST', { email: EMAIL, password: PASSWORD });
    token = login.token;
  }
  return send(path, method, body);
}
