package com.shopsphere.ai;

import com.shopsphere.entity.Product;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class AIRecommendationEngine {

    public String generateMessage(AIQuery query, List<Product> products) {

        if (products.isEmpty()) {
            return "😔 Sorry, I couldn't find any matching products.";
        }

        // Greeting
        if ("GREETING".equals(query.getIntent())) {
            return "👋 Hello! Welcome to ShopSphere AI.";
        }

        // Recommendation
        if ("RECOMMEND".equals(query.getIntent())) {

            return "⭐ Based on your request, I found "
                    + products.size()
                    + " recommended product(s).";
        }

        // Brand Search
        if (query.getBrand() != null) {

            return "🏷 Showing "
                    + products.size()
                    + " "
                    + capitalize(query.getBrand())
                    + " product(s).";
        }

        // Category Search
        if (query.getCategory() != null) {

            return "📂 Showing "
                    + products.size()
                    + " "
                    + query.getCategory()
                    + ".";
        }

        return "✅ Found "
                + products.size()
                + " matching product(s).";
    }

    private String capitalize(String text) {

        return text.substring(0,1).toUpperCase()
                + text.substring(1);
    }
}