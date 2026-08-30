package com.shopsphere.service.impl;

import com.shopsphere.dto.OrderItemResponse;
import com.shopsphere.dto.OrderResponse;
import com.shopsphere.entity.*;
import com.shopsphere.exception.ResourceNotFoundException;
import com.shopsphere.repository.CartRepository;
import com.shopsphere.repository.OrderItemRepository;
import com.shopsphere.repository.OrderRepository;
import com.shopsphere.repository.ProductRepository;
import com.shopsphere.repository.UserRepository;
import com.shopsphere.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public OrderResponse placeOrder(String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        List<CartItem> cartItems = cartRepository.findByUser(user);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        Order order = Order.builder()
                .user(user)
                .orderDate(LocalDateTime.now())
                .status(OrderStatus.PENDING)
                .totalAmount(BigDecimal.ZERO)
                .build();

        order = orderRepository.save(order);

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItemResponse> itemResponses = new ArrayList<>();

        for (CartItem cartItem : cartItems) {

            Product product = cartItem.getProduct();

            BigDecimal itemTotal =
                    product.getPrice().multiply(
                            BigDecimal.valueOf(cartItem.getQuantity()));

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .price(product.getPrice())
                    .build();

            orderItemRepository.save(orderItem);

            totalAmount = totalAmount.add(itemTotal);

            itemResponses.add(
                    OrderItemResponse.builder()
                            .productId(product.getId())
                            .productName(product.getName())
                            .quantity(cartItem.getQuantity())
                            .price(product.getPrice())
                            .totalPrice(itemTotal)
                            .build()
            );

            product.setStockQuantity(
                    product.getStockQuantity() - cartItem.getQuantity());

            productRepository.save(product);
        }

        order.setTotalAmount(totalAmount);

        orderRepository.save(order);

        cartRepository.deleteByUser(user);

        return OrderResponse.builder()
                .orderId(order.getId())
                .orderDate(order.getOrderDate())
                .status(order.getStatus())
                .totalAmount(order.getTotalAmount())
                .items(itemResponses)
                .build();
    }

    @Override
public List<OrderResponse> getMyOrders(String userEmail) {

    User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() ->
                    new ResourceNotFoundException("User not found"));

    List<Order> orders = orderRepository.findByUser(user);

    return orders.stream()
            .map(this::convertToOrderResponse)
            .toList();
}

    @Override
public OrderResponse getOrderById(Long orderId, String userEmail) {

    User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() ->
                    new ResourceNotFoundException("User not found"));

    Order order = orderRepository.findById(orderId)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Order not found"));

    if (!order.getUser().getId().equals(user.getId())) {
        throw new RuntimeException("You are not authorized to view this order.");
    }

    return convertToOrderResponse(order);
}

    @Override
@Transactional
public OrderResponse updateOrderStatus(Long orderId, String status) {

    Order order = orderRepository.findById(orderId)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Order not found"));

    try {
        order.setStatus(OrderStatus.valueOf(status.toUpperCase()));
    } catch (IllegalArgumentException ex) {
        throw new RuntimeException("Invalid order status");
    }

    orderRepository.save(order);

    return convertToOrderResponse(order);
}

    @Override
@Transactional
public void cancelOrder(Long orderId, String userEmail) {

    User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() ->
                    new ResourceNotFoundException("User not found"));

    Order order = orderRepository.findById(orderId)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Order not found"));

    if (!order.getUser().getId().equals(user.getId())) {
        throw new RuntimeException("You are not authorized to cancel this order.");
    }

    if (order.getStatus() == OrderStatus.SHIPPED ||
        order.getStatus() == OrderStatus.DELIVERED) {
        throw new RuntimeException("Order cannot be cancelled.");
    }

    order.setStatus(OrderStatus.CANCELLED);
    orderRepository.save(order);
}
    private OrderResponse convertToOrderResponse(Order order) {

    List<OrderItemResponse> items = order.getOrderItems()
            .stream()
            .map(this::convertToOrderItemResponse)
            .toList();

    return OrderResponse.builder()
            .orderId(order.getId())
            .orderDate(order.getOrderDate())
            .status(order.getStatus())
            .totalAmount(order.getTotalAmount())
            .items(items)
            .build();
}

private OrderItemResponse convertToOrderItemResponse(OrderItem item) {

    BigDecimal total =
            item.getPrice().multiply(
                    BigDecimal.valueOf(item.getQuantity()));

    return OrderItemResponse.builder()
            .productId(item.getProduct().getId())
            .productName(item.getProduct().getName())
            .quantity(item.getQuantity())
            .price(item.getPrice())
            .totalPrice(total)
            .build();
}
}