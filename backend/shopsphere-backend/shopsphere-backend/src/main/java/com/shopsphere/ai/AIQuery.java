package com.shopsphere.ai;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIQuery {

    // Original user message
    private String originalQuery;

    // Intent
    private String intent;

    // Product information
    private String brand;

    private String category;

    private BigDecimal budget;

    private String productOne;

    private String productTwo;

    // ===== AI Shopping Copilot Fields =====

    // STUDENT, PROFESSIONAL, GAMER...
    private String userType;

    // CODING, GAMING, CAMERA, BUSINESS...
    private String purpose;

    // Preferred brand
    private String preferredBrand;

    // AI preferences
    private boolean gaming;

    private boolean coding;

    private boolean photography;

    private boolean batteryPriority;

    private boolean lightweight;

    private boolean premium;

}