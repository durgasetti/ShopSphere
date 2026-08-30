package com.shopsphere.ai;

import com.shopsphere.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class AIComparisonService {

    public String compare(Product first, Product second) {

        if (first == null || second == null) {
            return "❌ Unable to compare the selected products.";
        }

        StringBuilder result = new StringBuilder();

        result.append("📊 Product Comparison\n\n");

        result.append("🟦 ").append(first.getName()).append("\n");
        result.append("Brand : ").append(first.getBrand()).append("\n");
        result.append("Price : ₹").append(first.getPrice()).append("\n");
        result.append("Category : ").append(first.getCategory().getName()).append("\n\n");

        result.append("🆚\n\n");

        result.append("🟩 ").append(second.getName()).append("\n");
        result.append("Brand : ").append(second.getBrand()).append("\n");
        result.append("Price : ₹").append(second.getPrice()).append("\n");
        result.append("Category : ").append(second.getCategory().getName()).append("\n\n");

        if (first.getPrice().compareTo(second.getPrice()) < 0) {

            result.append("💰 ")
                  .append(first.getName())
                  .append(" is cheaper by ₹")
                  .append(second.getPrice().subtract(first.getPrice()));

        } else if (first.getPrice().compareTo(second.getPrice()) > 0) {

            result.append("💰 ")
                  .append(second.getName())
                  .append(" is cheaper by ₹")
                  .append(first.getPrice().subtract(second.getPrice()));

        } else {

            result.append("💰 Both products have the same price.");

        }

        return result.toString();
    }
}