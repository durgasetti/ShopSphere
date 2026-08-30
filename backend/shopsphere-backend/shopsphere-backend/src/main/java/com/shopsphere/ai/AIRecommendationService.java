package com.shopsphere.ai;

import com.shopsphere.dto.AIResponse;
import com.shopsphere.entity.Product;
import com.shopsphere.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AIRecommendationService {

    private final ProductRepository productRepository;

    public AIRecommendationService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public AIResponse recommend(AIQuery query) {

        List<Product> products;

        // Category + Budget
        if (query.getCategory() != null && query.getBudget() != null) {

            products = productRepository
                    .findByCategory_NameContainingIgnoreCaseAndPriceLessThanEqual(
                            query.getCategory(),
                            query.getBudget()
                    );

            return AIResponse.builder()
                    .message(products.isEmpty()
                            ? "No products found."
                            : "Found " + products.size() + " product(s).")
                    .products(products)
                    .build();
        }

        // Category
        if (query.getCategory() != null) {

            products = productRepository
                    .findByCategory_NameContainingIgnoreCase(
                            query.getCategory()
                    );

            return AIResponse.builder()
                    .message(products.isEmpty()
                            ? "No products found."
                            : "Found " + products.size() + " product(s).")
                    .products(products)
                    .build();
        }

        // Brand
        if (query.getBrand() != null) {

            products = productRepository
                    .findByNameContainingIgnoreCaseOrBrandContainingIgnoreCase(
                            query.getBrand(),
                            query.getBrand()
                    );

            return AIResponse.builder()
                    .message(products.isEmpty()
                            ? "No products found."
                            : "Found " + products.size() + " product(s).")
                    .products(products)
                    .build();
        }

        // General Search
        products = productRepository
                .findByNameContainingIgnoreCaseOrBrandContainingIgnoreCase(
                        query.getOriginalQuery(),
                        query.getOriginalQuery()
                );

        return AIResponse.builder()
                .message(products.isEmpty()
                        ? "No products found."
                        : "Found " + products.size() + " product(s).")
                .products(products)
                .build();
    }
}