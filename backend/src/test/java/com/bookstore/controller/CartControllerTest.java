package com.bookstore.controller;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartDTO;
import com.bookstore.dto.CartItemDTO;
import com.bookstore.dto.UpdateCartItemRequest;
import com.bookstore.model.User;
import com.bookstore.service.AuthService;
import com.bookstore.service.CartService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CartControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private CartService cartService;

    @MockBean
    private AuthService authService;

    private User testUser;
    private CartDTO cartDTO;
    private CartItemDTO cartItemDTO;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L)
                .email("test@example.com")
                .name("Test User")
                .build();

        cartItemDTO = CartItemDTO.builder()
                .id(1L)
                .bookId(1L)
                .bookTitle("Clean Code")
                .bookAuthor("Robert C. Martin")
                .bookPrice(new BigDecimal("29.99"))
                .quantity(2)
                .subtotal(new BigDecimal("59.98"))
                .build();

        cartDTO = CartDTO.builder()
                .items(List.of(cartItemDTO))
                .total(new BigDecimal("59.98"))
                .itemCount(2)
                .build();
    }

    @Test
    @DisplayName("Should return user cart")
    @WithMockUser(username = "test@example.com")
    void getCart_ReturnsCart() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(cartService.getCart(1L)).thenReturn(cartDTO);

        mockMvc.perform(get("/api/cart"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(59.98))
                .andExpect(jsonPath("$.itemCount").value(2))
                .andExpect(jsonPath("$.items.length()").value(1));
    }

    @Test
    @DisplayName("Should add item to cart")
    @WithMockUser(username = "test@example.com")
    void addToCart_ReturnsCreated() throws Exception {
        AddToCartRequest request = new AddToCartRequest(1L, 2);

        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(cartService.addToCart(eq(1L), any(AddToCartRequest.class))).thenReturn(cartItemDTO);

        mockMvc.perform(post("/api/cart/items")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.bookTitle").value("Clean Code"))
                .andExpect(jsonPath("$.quantity").value(2));
    }

    @Test
    @DisplayName("Should update cart item quantity")
    @WithMockUser(username = "test@example.com")
    void updateCartItem_ReturnsUpdated() throws Exception {
        UpdateCartItemRequest request = new UpdateCartItemRequest(3);
        CartItemDTO updatedItem = CartItemDTO.builder()
                .id(1L)
                .bookId(1L)
                .bookTitle("Clean Code")
                .quantity(3)
                .subtotal(new BigDecimal("89.97"))
                .build();

        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(cartService.updateCartItem(1L, 1L, 3)).thenReturn(updatedItem);

        mockMvc.perform(put("/api/cart/items/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.quantity").value(3));
    }

    @Test
    @DisplayName("Should remove item from cart")
    @WithMockUser(username = "test@example.com")
    void removeCartItem_ReturnsNoContent() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        doNothing().when(cartService).removeCartItem(1L, 1L);

        mockMvc.perform(delete("/api/cart/items/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    @DisplayName("Should clear cart")
    @WithMockUser(username = "test@example.com")
    void clearCart_ReturnsNoContent() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        doNothing().when(cartService).clearCart(1L);

        mockMvc.perform(delete("/api/cart"))
                .andExpect(status().isNoContent());
    }

    @Test
    @DisplayName("Should return 403 for unauthenticated request")
    void getCart_Unauthenticated_Returns403() throws Exception {
        mockMvc.perform(get("/api/cart"))
                .andExpect(status().isForbidden());
    }
}
