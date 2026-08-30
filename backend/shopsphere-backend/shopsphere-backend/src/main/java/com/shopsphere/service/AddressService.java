package com.shopsphere.service;

import com.shopsphere.dto.AddressRequest;
import com.shopsphere.dto.AddressResponse;

import java.util.List;

public interface AddressService {

    AddressResponse addAddress(AddressRequest request, String userEmail);

    List<AddressResponse> getAddresses(String userEmail);

    AddressResponse updateAddress(Long addressId, AddressRequest request, String userEmail);

    void deleteAddress(Long addressId, String userEmail);

    void setDefaultAddress(Long addressId, String userEmail);
}