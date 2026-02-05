import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Cart, AddToCartRequest } from '../types';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

interface CartContextType {
  cart: Cart;
  isLoading: boolean;
  error: string | null;
  addToCart: (request: AddToCartRequest) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const emptyCart: Cart = { items: [], total: 0, itemCount: 0 };

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart>(emptyCart);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated } = useAuth();

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(emptyCart);
      return;
    }

    try {
      setIsLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load cart');
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (request: AddToCartRequest) => {
    try {
      setError(null);
      await cartService.addToCart(request);
      await refreshCart();
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to add item to cart';
      setError(message);
      throw err;
    }
  };

  const updateQuantity = async (itemId: number, quantity: number) => {
    const previousCart = cart;
    const updatedItems = cart.items.map(item => {
      if (item.id === itemId) {
        const newSubtotal = item.bookPrice * quantity;
        return { ...item, quantity, subtotal: newSubtotal };
      }
      return item;
    });
    const newTotal = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);
    const newItemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
    setCart({ items: updatedItems, total: newTotal, itemCount: newItemCount });

    try {
      setError(null);
      await cartService.updateCartItem(itemId, { quantity });
      const data = await cartService.getCart();
      setCart(data);
    } catch (err: any) {
      setCart(previousCart);
      const message = err.response?.data?.message || 'Failed to update quantity';
      setError(message);
      throw err;
    }
  };

  const removeItem = async (itemId: number) => {
    const previousCart = cart;
    const updatedItems = cart.items.filter(item => item.id !== itemId);
    const newTotal = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);
    const newItemCount = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
    setCart({ items: updatedItems, total: newTotal, itemCount: newItemCount });

    try {
      setError(null);
      await cartService.removeFromCart(itemId);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err: any) {
      setCart(previousCart);
      const message = err.response?.data?.message || 'Failed to remove item';
      setError(message);
      throw err;
    }
  };

  const clearCart = async () => {
    try {
      setError(null);
      await cartService.clearCart();
      setCart(emptyCart);
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to clear cart';
      setError(message);
      throw err;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        error,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
