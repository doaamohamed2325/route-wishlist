export class AppError extends Error {}

export const getErrorMessage = (error: unknown) =>
  error instanceof AppError ? error.message : 'Something went wrong. Try again.';
