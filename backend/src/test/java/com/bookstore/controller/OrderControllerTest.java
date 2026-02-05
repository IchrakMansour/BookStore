package com.bookstore.controller;

import com.bookstore.dto.OrderDTO;
import com.bookstore.dto.OrderItemDTO;
import com.bookstore.model.User;
import com.bookstore.service.AuthService;
import com.bookstore.service.OrderService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class OrderControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private OrderService orderService;

    @MockBean
    private AuthService authService;

    private User testUser;
    private OrderDTO orderDTO;

    @BeforeEach
    void setUp() {
        testUser = User.builder()
                .id(1L)
                .email("test@example.com")
                .name("Test User")
                .build();

        OrderItemDTO orderItemDTO = OrderItemDTO.builder()
                .id(1L)
                .bookId(1L)
                .bookTitle("Clean Code")
                .bookAuthor("Robert C. Martin")
                .quantity(2)
                .price(new BigDecimal("29.99"))
                .subtotal(new BigDecimal("59.98"))
                .build();

        orderDTO = OrderDTO.builder()
                .id(1L)
                .total(new BigDecimal("59.98"))
                .createdAt(LocalDateTime.now())
                .items(List.of(orderItemDTO))
                .build();
    }

    @Test
    @DisplayName("Should create order")
    @WithMockUser(username = "test@example.com")
    void createOrder_ReturnsCreated() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(orderService.createOrder(1L)).thenReturn(orderDTO);

        mockMvc.perform(post("/api/orders"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.total").value(59.98));
    }

    @Test
    @DisplayName("Should return user orders")
    @WithMockUser(username = "test@example.com")
    void getUserOrders_ReturnsOrders() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(orderService.getUserOrders(1L)).thenReturn(List.of(orderDTO));

        mockMvc.perform(get("/api/orders"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1))
                .andExpect(jsonPath("$[0].id").value(1));
    }

    @Test
    @DisplayName("Should return order by ID")
    @WithMockUser(username = "test@example.com")
    void getOrderById_ReturnsOrder() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(orderService.getOrderById(1L, 1L)).thenReturn(orderDTO);

        mockMvc.perform(get("/api/orders/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.total").value(59.98))
                .andExpect(jsonPath("$.items.length()").value(1));
    }

    @Test
    @DisplayName("Should return 403 for unauthenticated request")
    void createOrder_Unauthenticated_Returns403() throws Exception {
        mockMvc.perform(post("/api/orders"))
                .andExpect(status().isForbidden());
    }

    @Test
    @DisplayName("Should return empty list when no orders")
    @WithMockUser(username = "test@example.com")
    void getUserOrders_ReturnsEmptyList() throws Exception {
        when(authService.getCurrentUser("test@example.com")).thenReturn(testUser);
        when(orderService.getUserOrders(1L)).thenReturn(List.of());

        mockMvc.perform(get("/api/orders"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(0));
    }
}
