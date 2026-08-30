package com.shopsphere.service;

import com.shopsphere.dto.OrderResponse;

import java.util.List;

public interface OrderService {

    OrderResponse placeOrder(String userEmail);

    List<OrderResponse> getMyOrders(String userEmail);

    OrderResponse getOrderById(Long orderId, String userEmail);

    OrderResponse updateOrderStatus(Long orderId, String status);

    void cancelOrder(Long orderId, String userEmail);
}