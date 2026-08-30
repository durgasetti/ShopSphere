package com.shopsphere.controller;

import com.shopsphere.dto.AddressRequest;
import com.shopsphere.dto.AddressResponse;
import com.shopsphere.service.AddressService;
import com.shopsphere.util.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    @PostMapping
    public ResponseEntity<ApiResponse<AddressResponse>> addAddress(
            @Valid @RequestBody AddressRequest request,
            Authentication authentication) {

        AddressResponse response = addressService.addAddress(
                request,
                authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Address added successfully", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AddressResponse>>> getAddresses(
            Authentication authentication) {

        List<AddressResponse> responses =
                addressService.getAddresses(authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Addresses fetched successfully", responses));
    }

    @PutMapping("/{addressId}")
    public ResponseEntity<ApiResponse<AddressResponse>> updateAddress(
            @PathVariable Long addressId,
            @Valid @RequestBody AddressRequest request,
            Authentication authentication) {

        AddressResponse response = addressService.updateAddress(
                addressId,
                request,
                authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Address updated successfully", response));
    }

    @DeleteMapping("/{addressId}")
    public ResponseEntity<ApiResponse<String>> deleteAddress(
            @PathVariable Long addressId,
            Authentication authentication) {

        addressService.deleteAddress(addressId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Address deleted successfully", null));
    }

    @PutMapping("/{addressId}/default")
    public ResponseEntity<ApiResponse<String>> setDefaultAddress(
            @PathVariable Long addressId,
            Authentication authentication) {

        addressService.setDefaultAddress(addressId, authentication.getName());

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Default address updated successfully", null));
    }
}