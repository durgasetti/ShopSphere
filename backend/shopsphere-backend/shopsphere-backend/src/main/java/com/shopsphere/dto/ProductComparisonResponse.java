package com.shopsphere.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductComparisonResponse {

    private ProductResponse firstProduct;

    private ProductResponse secondProduct;

    private String aiVerdict;

    private String winner;

}