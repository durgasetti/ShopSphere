package com.shopsphere.controller;

import com.shopsphere.dto.ProductSpecificationRequest;
import com.shopsphere.dto.ProductSpecificationResponse;
import com.shopsphere.service.ProductSpecificationService;
import com.shopsphere.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductSpecificationController {

    private final ProductSpecificationService specificationService;

    @PostMapping("/{productId}/specification")
    public ResponseEntity<ApiResponse<ProductSpecificationResponse>>
    saveSpecification(
            @PathVariable Long productId,
            @RequestBody ProductSpecificationRequest request) {

        ProductSpecificationResponse response =
                specificationService.saveSpecification(
                        productId,
                        request
                );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Product specification saved successfully",
                        response
                )
        );
    }

    @GetMapping("/{productId}/specification")
    public ResponseEntity<ApiResponse<ProductSpecificationResponse>>
    getSpecification(
            @PathVariable Long productId) {

        ProductSpecificationResponse response =
                specificationService.getSpecification(productId);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Product specification fetched successfully",
                        response
                )
        );
    }

}