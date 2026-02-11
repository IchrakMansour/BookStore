package com.bookstore.service;

import com.bookstore.dto.OrderDTO;

import java.util.List;

public interface OrderService {

    OrderDTO createOrder(Long userId);

    List<OrderDTO> getUserOrders(Long userId);

    OrderDTO getOrderById(Long userId, Long orderId);
}
