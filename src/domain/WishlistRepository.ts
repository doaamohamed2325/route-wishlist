import { Product } from './Product';

export interface WishlistRepository {
  getWishlist(): Promise<Product[]>;
  remove(productId: string): Promise<void>;
  addToCart(productId: string): Promise<void>;
  addSamples(): Promise<void>;
}
