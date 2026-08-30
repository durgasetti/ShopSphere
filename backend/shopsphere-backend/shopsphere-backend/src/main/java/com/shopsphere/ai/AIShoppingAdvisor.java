package com.shopsphere.ai;

import com.shopsphere.entity.Product;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class AIShoppingAdvisor {

    public String advise(AIQuery query, List<Product> products) {

        if (products == null || products.isEmpty()) {

            return """
                    😔 Sorry!

                    I couldn't find any products matching your request.

                    Try:
                    • Increasing your budget
                    • Searching another brand
                    • Searching another category
                    """;
        }

        Product best = products.get(0);

        StringBuilder response = new StringBuilder();

        response.append("🤖 ShopSphere AI Shopping Advisor\n\n");

        response.append("🏆 Best Recommendation\n\n");

        response.append(best.getName()).append("\n");
        response.append("Brand : ").append(best.getBrand()).append("\n");
        response.append("Price : ₹").append(best.getPrice()).append("\n\n");

        response.append("Why I recommend this:\n\n");

        // Budget
        if (query.getBudget() != null) {

            if (best.getPrice().compareTo(query.getBudget()) <= 0) {

                response.append("✔ Fits within your budget.\n");

            } else {

                response.append("✔ Slightly above your budget but worth considering.\n");

            }

        }

        // Student
        if ("STUDENT".equals(query.getUserType())) {

            response.append("🎓 Good value for students.\n");

        }

        // Coding
        if (query.isCoding()) {

            response.append("💻 Suitable for coding and software development.\n");

        }

        // Gaming
        if (query.isGaming()) {

            response.append("🎮 Good option for gaming performance.\n");

        }

        // Photography
        if (query.isPhotography()) {

            response.append("📷 Recommended for camera and photography.\n");

        }

        // Battery
        if (query.isBatteryPriority()) {

            response.append("🔋 Good choice if battery life is important.\n");

        }

        // Lightweight
        if (query.isLightweight()) {

            response.append("🎒 Easy to carry while travelling.\n");

        }

        // Premium
        if (query.isPremium()) {

            response.append("💎 Premium quality product.\n");

        }

        response.append("\n");

        if (products.size() > 1) {

            response.append("📋 Other Recommendations\n\n");

            for (int i = 1; i < Math.min(products.size(), 5); i++) {

                Product p = products.get(i);

                response.append("• ")
                        .append(p.getName())
                        .append(" - ₹")
                        .append(p.getPrice())
                        .append("\n");

            }

        }

        response.append("\nHappy Shopping! 🛍");

        return response.toString();

    }

}