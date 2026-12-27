import { Product } from '../domain/Product';
import { WishlistRepository } from '../domain/WishlistRepository';
import { api } from './apiClient';

const toProduct = (item: any): Product => ({
  id: item._id,
  title: item.title,
  image: item.imageCover,
  price: item.priceAfterDiscount ?? item.price,
  oldPrice: item.priceAfterDiscount ? item.price : undefined,
});

export const wishlistRepository: WishlistRepository = {
  async getWishlist() {
    const json = await api('/wishlist');
    return json.data.map(toProduct);
  },
  async remove(productId) {
    await api(`/wishlist/${productId}`, 'DELETE');
  },
  async addToCart(productId) {
    await api('/cart', 'POST', { productId });
  },
  async addSamples() {
    const json = await api('/products?limit=3');
    for (const item of json.data) {
      await api('/wishlist', 'POST', { productId: item._id });
    }
  },
};
