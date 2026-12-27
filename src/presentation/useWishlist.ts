import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { getErrorMessage } from '../core/AppError';
import { wishlistRepository as repo } from '../data/wishlistRepositoryImpl';
import { Product } from '../domain/Product';

export function useWishlist() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setProducts(await repo.getWishlist());
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    try {
      await repo.remove(id);
      setProducts(current => current.filter(p => p.id !== id));
    } catch (e) {
      Alert.alert('Could not remove', getErrorMessage(e));
    }
  };

  const addToCart = async (id: string) => {
    setBusyId(id);
    try {
      await repo.addToCart(id);
      Alert.alert('Added to cart');
    } catch (e) {
      Alert.alert('Could not add', getErrorMessage(e));
    } finally {
      setBusyId('');
    }
  };

  const addSamples = async () => {
    setLoading(true);
    try {
      await repo.addSamples();
      await load();
    } catch (e) {
      setError(getErrorMessage(e));
      setLoading(false);
    }
  };

  return { products, loading, error, busyId, load, remove, addToCart, addSamples };
}
