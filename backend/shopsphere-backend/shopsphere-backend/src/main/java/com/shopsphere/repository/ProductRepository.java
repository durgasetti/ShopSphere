package com.shopsphere.repository;

import com.shopsphere.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    boolean existsByName(String name);

    Page<Product> findAll(Pageable pageable);

    List<Product> findByNameContainingIgnoreCase(String keyword);

    List<Product> findByCategoryId(Long categoryId);

    long countByStockQuantityLessThan(Integer stockQuantity);

    List<Product> findByNameContainingIgnoreCaseOrBrandContainingIgnoreCase(
            String name,
            String brand
    );

    List<Product> findByPriceLessThanEqual(BigDecimal price);

    // AI Search

    List<Product> findByCategory_NameContainingIgnoreCase(String category);

    List<Product> findByCategory_NameContainingIgnoreCaseAndPriceLessThanEqual(
            String category,
            BigDecimal price
    );
}