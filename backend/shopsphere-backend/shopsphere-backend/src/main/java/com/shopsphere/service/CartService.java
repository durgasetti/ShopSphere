package com.shopsphere.service;

import com.shopsphere.dto.CartRequest;
import com.shopsphere.dto.CartResponse;

import java.util.List;

public interface CartService {

    CartResponse addToCart(String userEmail, CartRequest request);

    List<CartResponse> getCartItems(String userEmail);

    CartResponse updateCartItem(Long cartItemId, Integer quantity, String userEmail);

    void removeCartItem(Long cartItemId, String userEmail);

    void clearCart(String userEmail);
}