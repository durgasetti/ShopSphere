package com.shopsphere.dto;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DashboardResponse {

    private Long totalUsers;

    private Long totalProducts;

    private Long totalCategories;

    private Long totalOrders;

    private BigDecimal totalRevenue;

    private Long pendingOrders;

    private Long shippedOrders;

    private Long deliveredOrders;

    private Long cancelledOrders;

    private Long lowStockProducts;
}