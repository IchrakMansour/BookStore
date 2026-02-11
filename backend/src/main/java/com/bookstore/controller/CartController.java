package com.bookstore.controller;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartDTO;
import com.bookstore.dto.CartItemDTO;
import com.bookstore.dto.UpdateCartItemRequest;
import com.bookstore.model.User;
import com.bookstore.service.AuthService;
import com.bookstore.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@Validated
public class CartController {

    private final CartService cartService;
    private final AuthService authService;

    @GetMapping
    public ResponseEntity<CartDTO> getCart(Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(cartService.getCart(user.getId()));
    }

    @PostMapping("/items")
    public ResponseEntity<CartItemDTO> addToCart(
            Authentication authentication,
            @Valid @RequestBody AddToCartRequest request) {
        User user = getCurrentUser(authentication);
        CartItemDTO item = cartService.addToCart(user.getId(), request);
        return new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    @PutMapping("/items/{itemId}")
    public ResponseEntity<CartItemDTO> updateCartItem(
            Authentication authentication,
            @PathVariable Long itemId,
            @Valid @RequestBody UpdateCartItemRequest request) {
        User user = getCurrentUser(authentication);
        CartItemDTO item = cartService.updateCartItem(user.getId(), itemId, request.getQuantity());
        return ResponseEntity.ok(item);
    }

    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<Void> removeCartItem(
            Authentication authentication,
            @PathVariable Long itemId) {
        User user = getCurrentUser(authentication);
        cartService.removeCartItem(user.getId(), itemId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> clearCart(Authentication authentication) {
        User user = getCurrentUser(authentication);
        cartService.clearCart(user.getId());
        return ResponseEntity.noContent().build();
    }

    private User getCurrentUser(Authentication authentication) {
        return authService.getCurrentUser(authentication.getName());
    }
}
