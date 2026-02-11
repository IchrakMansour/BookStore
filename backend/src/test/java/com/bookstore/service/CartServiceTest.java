package com.bookstore.service;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartDTO;
import com.bookstore.dto.CartItemDTO;
import com.bookstore.exception.BadRequestException;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.model.Book;
import com.bookstore.model.CartItem;
import com.bookstore.model.User;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartItemRepository;
import com.bookstore.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CartServiceTest {

    @Mock
    private CartItemRepository cartItemRepository;

    @Mock
    private BookRepository bookRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CartServiceImpl cartService;

    private User user;
    private Book book;
    private CartItem cartItem;

    @BeforeEach
    void setUp() {
        user = User.builder()
                .id(1L)
                .email("test@example.com")
                .password("password")
                .name("Test User")
                .cartItems(new ArrayList<>())
                .build();

        book = Book.builder()
                .id(1L)
                .title("Clean Code")
                .author("Robert C. Martin")
                .price(new BigDecimal("29.99"))
                .build();

        cartItem = CartItem.builder()
                .id(1L)
                .user(user)
                .book(book)
                .quantity(2)
                .build();
    }

    @Test
    @DisplayName("Should return user's cart")
    void getCart_ReturnsCartDTO() {
        when(cartItemRepository.findByUserId(1L)).thenReturn(List.of(cartItem));

        CartDTO result = cartService.getCart(1L);

        assertThat(result.getItems()).hasSize(1);
        assertThat(result.getTotal()).isEqualTo(new BigDecimal("59.98"));
        assertThat(result.getItemCount()).isEqualTo(1);
    }

    @Test
    @DisplayName("Should return empty cart when no items")
    void getCart_ReturnsEmptyCart() {
        when(cartItemRepository.findByUserId(1L)).thenReturn(List.of());

        CartDTO result = cartService.getCart(1L);

        assertThat(result.getItems()).isEmpty();
        assertThat(result.getTotal()).isEqualTo(BigDecimal.ZERO);
        assertThat(result.getItemCount()).isEqualTo(0);
    }

    @Test
    @DisplayName("Should add new item to cart")
    void addToCart_AddsNewItem() {
        AddToCartRequest request = new AddToCartRequest(1L, 2);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));
        when(cartItemRepository.findByUserIdAndBookId(1L, 1L)).thenReturn(Optional.empty());
        when(cartItemRepository.save(any(CartItem.class))).thenReturn(cartItem);

        CartItemDTO result = cartService.addToCart(1L, request);

        assertThat(result.getBookId()).isEqualTo(1L);
        assertThat(result.getQuantity()).isEqualTo(2);
        verify(cartItemRepository).save(any(CartItem.class));
    }

    @Test
    @DisplayName("Should update quantity when item already in cart")
    void addToCart_UpdatesExistingItem() {
        AddToCartRequest request = new AddToCartRequest(1L, 3);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(bookRepository.findById(1L)).thenReturn(Optional.of(book));
        when(cartItemRepository.findByUserIdAndBookId(1L, 1L)).thenReturn(Optional.of(cartItem));
        when(cartItemRepository.save(any(CartItem.class))).thenReturn(cartItem);

        CartItemDTO result = cartService.addToCart(1L, request);

        assertThat(result.getQuantity()).isEqualTo(5); // 2 + 3
        verify(cartItemRepository).save(any(CartItem.class));
    }

    @Test
    @DisplayName("Should throw exception when book not found")
    void addToCart_ThrowsException_WhenBookNotFound() {
        AddToCartRequest request = new AddToCartRequest(99L, 1);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(bookRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> cartService.addToCart(1L, request))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Book not found with id: 99");
    }

    @Test
    @DisplayName("Should update cart item quantity")
    void updateCartItem_UpdatesQuantity() {
        when(cartItemRepository.findById(1L)).thenReturn(Optional.of(cartItem));
        when(cartItemRepository.save(any(CartItem.class))).thenReturn(cartItem);

        CartItemDTO result = cartService.updateCartItem(1L, 1L, 5);

        assertThat(result.getQuantity()).isEqualTo(5);
        verify(cartItemRepository).save(any(CartItem.class));
    }

    @Test
    @DisplayName("Should throw exception when cart item not found")
    void updateCartItem_ThrowsException_WhenNotFound() {
        when(cartItemRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> cartService.updateCartItem(1L, 99L, 5))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Cart item not found");
    }

    @Test
    @DisplayName("Should remove cart item")
    void removeCartItem_RemovesItem() {
        when(cartItemRepository.findById(1L)).thenReturn(Optional.of(cartItem));
        doNothing().when(cartItemRepository).delete(cartItem);

        cartService.removeCartItem(1L, 1L);

        verify(cartItemRepository).delete(cartItem);
    }

    @Test
    @DisplayName("Should clear cart")
    void clearCart_RemovesAllItems() {
        doNothing().when(cartItemRepository).deleteByUserId(1L);

        cartService.clearCart(1L);

        verify(cartItemRepository).deleteByUserId(1L);
    }
}
