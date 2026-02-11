package com.bookstore.service;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartDTO;
import com.bookstore.dto.CartItemDTO;

public interface CartService {

    CartDTO getCart(Long userId);

    CartItemDTO addToCart(Long userId, AddToCartRequest request);

    CartItemDTO updateCartItem(Long userId, Long cartItemId, Integer quantity);

    void removeCartItem(Long userId, Long cartItemId);

    void clearCart(Long userId);
}
