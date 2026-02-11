package com.bookstore.service;

import com.bookstore.dto.OrderDTO;
import com.bookstore.exception.BadRequestException;
import com.bookstore.exception.ResourceNotFoundException;
import com.bookstore.model.*;
import com.bookstore.repository.CartItemRepository;
import com.bookstore.repository.OrderRepository;
import com.bookstore.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private CartItemRepository cartItemRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private OrderServiceImpl orderService;

    private User user;
    private Book book;
    private CartItem cartItem;
    private Order order;

    @BeforeEach
    void setUp() {
        user = User.builder()
                .id(1L)
                .email("test@example.com")
                .password("password")
                .name("Test User")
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

        order = Order.builder()
                .id(1L)
                .user(user)
                .total(new BigDecimal("59.98"))
                .createdAt(LocalDateTime.now())
                .orderItems(new ArrayList<>())
                .build();
    }

    @Test
    @DisplayName("Should create order from cart")
    void createOrder_CreatesOrderFromCart() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(cartItemRepository.findByUserId(1L)).thenReturn(List.of(cartItem));
        when(orderRepository.save(any(Order.class))).thenReturn(order);
        doNothing().when(cartItemRepository).deleteByUserId(1L);

        OrderDTO result = orderService.createOrder(1L);

        assertThat(result).isNotNull();
        assertThat(result.getTotal()).isEqualTo(new BigDecimal("59.98"));
        verify(orderRepository).save(any(Order.class));
        verify(cartItemRepository).deleteByUserId(1L);
    }

    @Test
    @DisplayName("Should throw exception when cart is empty")
    void createOrder_ThrowsException_WhenCartEmpty() {
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(cartItemRepository.findByUserId(1L)).thenReturn(List.of());

        assertThatThrownBy(() -> orderService.createOrder(1L))
                .isInstanceOf(BadRequestException.class)
                .hasMessage("Cart is empty");
    }

    @Test
    @DisplayName("Should return user orders")
    void getUserOrders_ReturnsOrders() {
        when(orderRepository.findByUserIdOrderByCreatedAtDesc(1L)).thenReturn(List.of(order));

        List<OrderDTO> result = orderService.getUserOrders(1L);

        assertThat(result).hasSize(1);
        assertThat(result.get(0).getId()).isEqualTo(1L);
    }

    @Test
    @DisplayName("Should return order by ID")
    void getOrderById_ReturnsOrder() {
        when(orderRepository.findById(1L)).thenReturn(Optional.of(order));

        OrderDTO result = orderService.getOrderById(1L, 1L);

        assertThat(result.getId()).isEqualTo(1L);
        assertThat(result.getTotal()).isEqualTo(new BigDecimal("59.98"));
    }

    @Test
    @DisplayName("Should throw exception when order not found")
    void getOrderById_ThrowsException_WhenNotFound() {
        when(orderRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> orderService.getOrderById(1L, 99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Order not found");
    }

    @Test
    @DisplayName("Should throw exception when order belongs to different user")
    void getOrderById_ThrowsException_WhenWrongUser() {
        User otherUser = User.builder().id(2L).build();
        order.setUser(otherUser);
        when(orderRepository.findById(1L)).thenReturn(Optional.of(order));

        assertThatThrownBy(() -> orderService.getOrderById(1L, 1L))
                .isInstanceOf(BadRequestException.class)
                .hasMessage("Order does not belong to user");
    }
}
