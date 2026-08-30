package com.shopsphere.service;

import com.shopsphere.ai.*;
import com.shopsphere.dto.AIResponse;
import com.shopsphere.entity.Product;
import com.shopsphere.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AIService {

    private final AIQueryAnalyzer analyzer;
    private final AIComparisonService comparisonService;
    private final AIShoppingAdvisor shoppingAdvisor;
    private final AIProductScorer productScorer;
    private final ProductRepository productRepository;

    public AIService(
            AIQueryAnalyzer analyzer,
            AIComparisonService comparisonService,
            AIShoppingAdvisor shoppingAdvisor,
            AIProductScorer productScorer,
            ProductRepository productRepository) {

        this.analyzer = analyzer;
        this.comparisonService = comparisonService;
        this.shoppingAdvisor = shoppingAdvisor;
        this.productScorer = productScorer;
        this.productRepository = productRepository;
    }

    public AIResponse processQuery(String message) {

        AIQuery query = analyzer.analyze(message);

        // Greeting
        if ("GREETING".equals(query.getIntent())) {

            return AIResponse.builder()
                    .message("👋 Hello! Welcome to ShopSphere AI.")
                    .products(List.of())
                    .build();
        }

        // Comparison
        if ("COMPARE".equals(query.getIntent())) {

            String[] parts = message.toLowerCase().split("vs|compare");

            if (parts.length >= 2) {

                String firstKeyword = parts[0]
                        .replace("compare", "")
                        .trim();

                String secondKeyword = parts[1]
                        .trim();

                Product first = productRepository
                        .findByNameContainingIgnoreCaseOrBrandContainingIgnoreCase(
                                firstKeyword,
                                firstKeyword
                        )
                        .stream()
                        .findFirst()
                        .orElse(null);

                Product second = productRepository
                        .findByNameContainingIgnoreCaseOrBrandContainingIgnoreCase(
                                secondKeyword,
                                secondKeyword
                        )
                        .stream()
                        .findFirst()
                        .orElse(null);

                return AIResponse.builder()
                        .message(comparisonService.compare(first, second))
                        .products(
                                List.of(first, second)
                                        .stream()
                                        .filter(p -> p != null)
                                        .toList()
                        )
                        .build();
            }
        }

        // Load all products
        List<Product> products = productRepository.findAll();

        // Rank products
        List<Product> rankedProducts =
                productScorer.rankProducts(query, products);

        // Keep only Top 5
        if (rankedProducts.size() > 5) {

            rankedProducts = rankedProducts.subList(0, 5);

        }

        return AIResponse.builder()
                .message(
                        shoppingAdvisor.advise(
                                query,
                                rankedProducts
                        )
                )
                .products(rankedProducts)
                .build();

    }
}