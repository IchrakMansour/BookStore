package com.bookstore.controller;

import com.bookstore.dto.OrderDTO;
import com.bookstore.model.User;
import com.bookstore.service.AuthService;
import com.bookstore.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
@Validated
public class OrderController {

    private final OrderService orderService;
    private final AuthService authService;

    @PostMapping
    public ResponseEntity<OrderDTO> createOrder(Authentication authentication) {
        User user = getCurrentUser(authentication);
        OrderDTO order = orderService.createOrder(user.getId());
        return new ResponseEntity<>(order, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<OrderDTO>> getUserOrders(Authentication authentication) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(orderService.getUserOrders(user.getId()));
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderDTO> getOrderById(
            Authentication authentication,
            @PathVariable Long orderId) {
        User user = getCurrentUser(authentication);
        return ResponseEntity.ok(orderService.getOrderById(user.getId(), orderId));
    }

    private User getCurrentUser(Authentication authentication) {
        return authService.getCurrentUser(authentication.getName());
    }
}
