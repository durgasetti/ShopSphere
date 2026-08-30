package com.shopsphere.controller;

import com.shopsphere.dto.OrderResponse;
import com.shopsphere.service.OrderService;
import com.shopsphere.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/place")
    public ResponseEntity<ApiResponse<OrderResponse>> placeOrder(Authentication authentication) {

        OrderResponse response = orderService.placeOrder(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Order placed successfully", response)
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<OrderResponse>>> getMyOrders(Authentication authentication) {

        List<OrderResponse> orders = orderService.getMyOrders(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Orders fetched successfully", orders)
        );
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<ApiResponse<OrderResponse>> getOrderById(
            @PathVariable Long orderId,
            Authentication authentication) {

        OrderResponse order = orderService.getOrderById(orderId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Order fetched successfully", order)
        );
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {

        OrderResponse order = orderService.updateOrderStatus(orderId, status);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Order status updated successfully", order)
        );
    }

    @DeleteMapping("/{orderId}")
    public ResponseEntity<ApiResponse<Void>> cancelOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        orderService.cancelOrder(orderId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Order cancelled successfully", null)
        );
    }
}