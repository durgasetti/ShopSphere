package com.shopsphere.ai;

import com.shopsphere.entity.Product;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Component
public class AIProductScorer {

    public List<Product> rankProducts(AIQuery query, List<Product> products) {

        List<ScoredProduct> scoredProducts = new ArrayList<>();

        for (Product product : products) {

            // ===========================
            // HARD FILTER : CATEGORY
            // ===========================

            if (query.getCategory() != null) {

                if (!product.getCategory()
                        .getName()
                        .equalsIgnoreCase(query.getCategory())) {

                    continue;
                }

            }

            // ===========================
            // HARD FILTER : BUDGET
            // ===========================

            if (query.getBudget() != null) {

                if (product.getPrice().compareTo(query.getBudget()) > 0) {

                    continue;

                }

            }

            int score = 0;

            // ===========================
            // BRAND
            // ===========================

            if (query.getPreferredBrand() != null) {

                if (product.getBrand()
                        .equalsIgnoreCase(query.getPreferredBrand())) {

                    score += 40;

                }

            }

            // ===========================
            // STUDENT
            // ===========================

            if ("STUDENT".equals(query.getUserType())) {

                score += 10;

            }

            // ===========================
            // CODING
            // ===========================

            if (query.isCoding()) {

                if (product.getCategory()
                        .getName()
                        .equalsIgnoreCase("Laptops")) {

                    score += 25;

                }

            }

            // ===========================
            // GAMING
            // ===========================

            if (query.isGaming()) {

                String name = product.getName().toLowerCase();

                if (name.contains("tuf")
                        || name.contains("legion")
                        || name.contains("rog")
                        || name.contains("predator")
                        || name.contains("aspire")) {

                    score += 60;

                }

            }

            // ===========================
            // CAMERA
            // ===========================

            if (query.isPhotography()) {

                String name = product.getName().toLowerCase();

                if (name.contains("iphone")
                        || name.contains("pixel")
                        || name.contains("galaxy")) {

                    score += 50;

                }

            }

            // ===========================
            // BATTERY
            // ===========================

            if (query.isBatteryPriority()) {

                score += 20;

            }

            // ===========================
            // PREMIUM
            // ===========================

            if (query.isPremium()) {

                score += 20;

            }

            scoredProducts.add(
                    new ScoredProduct(product, score)
            );

        }

        scoredProducts.sort(
                Comparator.comparingInt(
                        ScoredProduct::getScore
                ).reversed()
        );

        List<Product> rankedProducts = new ArrayList<>();

        for (ScoredProduct scored : scoredProducts) {

            rankedProducts.add(scored.getProduct());

        }

        return rankedProducts;

    }

    private static class ScoredProduct {

        private final Product product;

        private final int score;

        public ScoredProduct(Product product, int score) {

            this.product = product;
            this.score = score;

        }

        public Product getProduct() {

            return product;

        }

        public int getScore() {

            return score;

        }

    }

}