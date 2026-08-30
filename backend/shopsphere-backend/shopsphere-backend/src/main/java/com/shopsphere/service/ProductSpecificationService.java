package com.shopsphere.service;

import com.shopsphere.dto.ProductSpecificationRequest;
import com.shopsphere.dto.ProductSpecificationResponse;

public interface ProductSpecificationService {

    ProductSpecificationResponse saveSpecification(
            Long productId,
            ProductSpecificationRequest request
    );

    ProductSpecificationResponse getSpecification(
            Long productId
    );

}