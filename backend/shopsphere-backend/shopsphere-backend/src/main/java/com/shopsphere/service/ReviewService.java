package com.shopsphere.service;

import com.shopsphere.dto.ReviewRequest;
import com.shopsphere.dto.ReviewResponse;

import java.util.List;

public interface ReviewService {

    ReviewResponse addReview(Long productId, ReviewRequest request, String userEmail);

    List<ReviewResponse> getReviewsByProduct(Long productId);

    void deleteReview(Long reviewId, String userEmail);
}