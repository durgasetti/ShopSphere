package com.shopsphere.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductSpecificationResponse {

    private Long id;

    private String processor;

    private Integer ram;

    private Integer storage;

    private String gpu;

    private Integer battery;

    private Integer cameraMp;

    private String display;

    private Integer refreshRate;

    private Double weight;

}