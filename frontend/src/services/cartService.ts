import api from './api';
import { Cart, CartItem, AddToCartRequest, UpdateCartItemRequest } from '../types';

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await api.get<Cart>('/cart');
    return response.data;
  },

  async addToCart(request: AddToCartRequest): Promise<CartItem> {
    const response = await api.post<CartItem>('/cart/items', request);
    return response.data;
  },

  async updateCartItem(itemId: number, request: UpdateCartItemRequest): Promise<CartItem> {
    const response = await api.put<CartItem>(`/cart/items/${itemId}`, request);
    return response.data;
  },

  async removeFromCart(itemId: number): Promise<void> {
    await api.delete(`/cart/items/${itemId}`);
  },

  async clearCart(): Promise<void> {
    await api.delete('/cart');
  },
};
