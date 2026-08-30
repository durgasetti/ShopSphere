package com.shopsphere.controller;

import com.shopsphere.dto.DashboardResponse;
import com.shopsphere.service.DashboardService;
import com.shopsphere.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard() {

        DashboardResponse response = dashboardService.getDashboardSummary();

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Dashboard fetched successfully", response)
        );
    }
}