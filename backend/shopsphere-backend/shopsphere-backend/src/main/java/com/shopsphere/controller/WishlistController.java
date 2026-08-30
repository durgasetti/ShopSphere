package com.shopsphere.controller;

import com.shopsphere.dto.WishlistResponse;
import com.shopsphere.service.WishlistService;
import com.shopsphere.util.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;

    @PostMapping("/{productId}")
    public ResponseEntity<ApiResponse<WishlistResponse>> addToWishlist(
            @PathVariable Long productId,
            Authentication authentication) {

        WishlistResponse response = wishlistService.addToWishlist(
                productId,
                authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        "Product added to wishlist successfully",
                        response)
        );
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<WishlistResponse>>> getWishlist(
            Authentication authentication) {

        List<WishlistResponse> wishlist =
                wishlistService.getWishlist(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        "Wishlist fetched successfully",
                        wishlist)
        );
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<ApiResponse<Void>> removeFromWishlist(
            @PathVariable Long productId,
            Authentication authentication) {

        wishlistService.removeFromWishlist(
                productId,
                authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true,
                        "Product removed from wishlist successfully",
                        null)
        );
    }
}