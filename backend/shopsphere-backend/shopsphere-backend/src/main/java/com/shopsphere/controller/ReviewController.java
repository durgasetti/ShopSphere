package com.shopsphere.controller;

import com.shopsphere.dto.ReviewRequest;
import com.shopsphere.dto.ReviewResponse;
import com.shopsphere.service.ReviewService;
import com.shopsphere.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping("/{productId}")
    public ResponseEntity<ApiResponse<ReviewResponse>> addReview(
            @PathVariable Long productId,
            @Valid @RequestBody ReviewRequest request,
            Authentication authentication) {

        ReviewResponse response = reviewService.addReview(
                productId,
                request,
                authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Review added successfully", response));
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<ApiResponse<List<ReviewResponse>>> getReviews(
            @PathVariable Long productId) {

        List<ReviewResponse> reviews =
                reviewService.getReviewsByProduct(productId);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Reviews fetched successfully", reviews));
    }

    @DeleteMapping("/{reviewId}")
    public ResponseEntity<ApiResponse<String>> deleteReview(
            @PathVariable Long reviewId,
            Authentication authentication) {

        reviewService.deleteReview(reviewId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Review deleted successfully", null));
    }
}