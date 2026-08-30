package com.shopsphere.controller;

import com.shopsphere.dto.CartRequest;
import com.shopsphere.dto.CartResponse;
import com.shopsphere.service.CartService;
import com.shopsphere.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<CartResponse>> addToCart(
            @Valid @RequestBody CartRequest request,
            Authentication authentication) {

        CartResponse response =
                cartService.addToCart(authentication.getName(), request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true,
                        "Product added to cart successfully",
                        response
                ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CartResponse>>> getCart(
            Authentication authentication) {

        List<CartResponse> cart =
                cartService.getCartItems(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Cart fetched successfully",
                        cart
                )
        );
    }

    @PutMapping("/{cartItemId}")
    public ResponseEntity<ApiResponse<CartResponse>> updateCartItem(
            @PathVariable Long cartItemId,
            @RequestParam Integer quantity,
            Authentication authentication) {

        CartResponse response =
                cartService.updateCartItem(cartItemId, quantity, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Cart updated successfully",
                        response
                )
        );
    }

    @DeleteMapping("/{cartItemId}")
    public ResponseEntity<ApiResponse<String>> removeCartItem(
            @PathVariable Long cartItemId,
            Authentication authentication) {

        cartService.removeCartItem(cartItemId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Cart item removed successfully",
                        "Item removed"
                )
        );
    }

    @DeleteMapping("/clear")
    public ResponseEntity<ApiResponse<String>> clearCart(
            Authentication authentication) {

        cartService.clearCart(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Cart cleared successfully",
                        "Cart cleared"
                )
        );
    }
}