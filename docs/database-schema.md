# Complete Database Schema

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |
| **Database Engine** | MySQL 8.0+ |
| **Charset** | utf8mb4 |
| **Collation** | utf8mb4_unicode_ci |

---

## Table of Contents

1. [Schema Overview](#1-schema-overview)
2. [Entity Relationship Summary](#2-entity-relationship-summary)
3. [DDL Script](#3-ddl-script)
4. [Seed Data](#4-seed-data)
5. [Index Strategy](#5-index-strategy)
6. [Constraints & Business Rules](#6-constraints--business-rules)

---

## 1. Schema Overview

| # | Table | Rows (est.) | Description |
|---|---|---|---|
| 1 | `roles` | 2 | System roles (ADMIN, CUSTOMER) |
| 2 | `users` | High | Authentication identity |
| 3 | `user_profiles` | High | Extended user information (1:1) |
| 4 | `addresses` | High | User shipping/billing addresses |
| 5 | `refresh_tokens` | Medium | JWT refresh token store |
| 6 | `password_reset_tokens` | Low | Password reset flow tokens |
| 7 | `email_verification_tokens` | Low | Email verification tokens |
| 8 | `categories` | Low | Hierarchical product categories |
| 9 | `products` | Medium | Product catalog |
| 10 | `product_categories` | Medium | Product ↔ Category join (M:N) |
| 11 | `product_images` | Medium | Product image gallery |
| 12 | `inventory` | Medium | Stock levels (1:1 with product) |
| 13 | `carts` | High | User shopping carts (1:1) |
| 14 | `cart_items` | High | Items within carts |
| 15 | `wishlists` | High | User wishlists (1:1) |
| 16 | `wishlist_items` | Medium | Items within wishlists |
| 17 | `orders` | High | Placed orders |
| 18 | `order_items` | High | Order line items with snapshots |
| 19 | `reviews` | Medium | Product reviews and ratings |

**Total Tables:** 19

---

## 2. Entity Relationship Summary

| Parent | Child | Relationship | FK Column |
|---|---|---|---|
| roles | users | OneToMany | users.role_id |
| users | user_profiles | OneToOne | user_profiles.user_id |
| users | addresses | OneToMany | addresses.user_id |
| users | refresh_tokens | OneToMany | refresh_tokens.user_id |
| users | password_reset_tokens | OneToMany | password_reset_tokens.user_id |
| users | email_verification_tokens | OneToMany | email_verification_tokens.user_id |
| users | carts | OneToOne | carts.user_id |
| users | wishlists | OneToOne | wishlists.user_id |
| users | orders | OneToMany | orders.user_id |
| users | reviews | OneToMany | reviews.user_id |
| categories | categories | Self-referencing | categories.parent_id |
| categories | products | ManyToMany | product_categories |
| products | product_images | OneToMany | product_images.product_id |
| products | inventory | OneToOne | inventory.product_id |
| products | cart_items | OneToMany | cart_items.product_id |
| products | wishlist_items | OneToMany | wishlist_items.product_id |
| products | order_items | OneToMany | order_items.product_id |
| products | reviews | OneToMany | reviews.product_id |
| carts | cart_items | OneToMany | cart_items.cart_id |
| wishlists | wishlist_items | OneToMany | wishlist_items.wishlist_id |
| orders | order_items | OneToMany | order_items.order_id |

---

## 3. DDL Script

```sql
-- ============================================================
-- E-Commerce Platform — Initial Schema (V1)
-- MySQL 8.0+
-- ============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------
-- 1. ROLES
-- ------------------------------------------------------------
CREATE TABLE roles (
    id          BIGINT          NOT NULL AUTO_INCREMENT,
    name        VARCHAR(50)     NOT NULL,
    description VARCHAR(255)    NULL,
    created_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_roles_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 2. USERS
-- ------------------------------------------------------------
CREATE TABLE users (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    email           VARCHAR(255)    NOT NULL,
    password        VARCHAR(255)    NOT NULL,
    role_id         BIGINT          NOT NULL,
    email_verified  BOOLEAN         NOT NULL DEFAULT FALSE,
    enabled         BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_users_email (email),
    KEY idx_users_role_id (role_id),
    CONSTRAINT fk_users_role_id FOREIGN KEY (role_id) REFERENCES roles (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 3. USER PROFILES (1:1 with users)
-- ------------------------------------------------------------
CREATE TABLE user_profiles (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    first_name      VARCHAR(100)    NULL,
    last_name       VARCHAR(100)    NULL,
    phone           VARCHAR(20)     NULL,
    avatar_url      VARCHAR(500)    NULL,
    date_of_birth   DATE            NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_user_profiles_user_id (user_id),
    CONSTRAINT fk_user_profiles_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 4. ADDRESSES
-- ------------------------------------------------------------
CREATE TABLE addresses (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    label           VARCHAR(50)     NULL,
    street          VARCHAR(255)    NOT NULL,
    city            VARCHAR(100)    NOT NULL,
    state           VARCHAR(100)    NOT NULL,
    postal_code     VARCHAR(20)     NOT NULL,
    country         VARCHAR(100)    NOT NULL,
    is_default      BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_addresses_user_id (user_id),
    CONSTRAINT fk_addresses_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 5. REFRESH TOKENS
-- ------------------------------------------------------------
CREATE TABLE refresh_tokens (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    token           VARCHAR(500)    NOT NULL,
    expiry_date     TIMESTAMP       NOT NULL,
    revoked         BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_refresh_tokens_token (token),
    KEY idx_refresh_tokens_user_id (user_id),
    KEY idx_refresh_tokens_expiry (expiry_date),
    CONSTRAINT fk_refresh_tokens_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 6. PASSWORD RESET TOKENS
-- ------------------------------------------------------------
CREATE TABLE password_reset_tokens (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    token           VARCHAR(255)    NOT NULL,
    expiry_date     TIMESTAMP       NOT NULL,
    used            BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_password_reset_tokens_token (token),
    KEY idx_password_reset_tokens_user_id (user_id),
    CONSTRAINT fk_password_reset_tokens_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 7. EMAIL VERIFICATION TOKENS
-- ------------------------------------------------------------
CREATE TABLE email_verification_tokens (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    token           VARCHAR(255)    NOT NULL,
    expiry_date     TIMESTAMP       NOT NULL,
    used            BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_email_verification_tokens_token (token),
    KEY idx_email_verification_tokens_user_id (user_id),
    CONSTRAINT fk_email_verification_tokens_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 8. CATEGORIES (self-referencing hierarchy)
-- ------------------------------------------------------------
CREATE TABLE categories (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    name            VARCHAR(100)    NOT NULL,
    slug            VARCHAR(120)    NOT NULL,
    description     TEXT            NULL,
    parent_id       BIGINT          NULL,
    image_url       VARCHAR(500)    NULL,
    active          BOOLEAN         NOT NULL DEFAULT TRUE,
    sort_order      INT             NOT NULL DEFAULT 0,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_categories_slug (slug),
    KEY idx_categories_parent_id (parent_id),
    KEY idx_categories_active (active),
    CONSTRAINT fk_categories_parent_id FOREIGN KEY (parent_id) REFERENCES categories (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 9. PRODUCTS
-- ------------------------------------------------------------
CREATE TABLE products (
    id                  BIGINT          NOT NULL AUTO_INCREMENT,
    name                VARCHAR(255)    NOT NULL,
    slug                VARCHAR(280)    NOT NULL,
    description         TEXT            NULL,
    sku                 VARCHAR(100)    NOT NULL,
    price               DECIMAL(12, 2)  NOT NULL,
    compare_at_price    DECIMAL(12, 2)  NULL,
    weight              DECIMAL(10, 2)  NULL,
    active              BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_products_slug (slug),
    UNIQUE KEY uk_products_sku (sku),
    KEY idx_products_active (active),
    KEY idx_products_price (price),
    KEY idx_products_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 10. PRODUCT CATEGORIES (M:N join table)
-- ------------------------------------------------------------
CREATE TABLE product_categories (
    product_id      BIGINT          NOT NULL,
    category_id     BIGINT          NOT NULL,
    PRIMARY KEY (product_id, category_id),
    KEY idx_product_categories_category_id (category_id),
    CONSTRAINT fk_product_categories_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    CONSTRAINT fk_product_categories_category_id FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 11. PRODUCT IMAGES
-- ------------------------------------------------------------
CREATE TABLE product_images (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    product_id      BIGINT          NOT NULL,
    url             VARCHAR(500)    NOT NULL,
    alt_text        VARCHAR(255)    NULL,
    sort_order      INT             NOT NULL DEFAULT 0,
    is_primary      BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_product_images_product_id (product_id),
    CONSTRAINT fk_product_images_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 12. INVENTORY (1:1 with products)
-- ------------------------------------------------------------
CREATE TABLE inventory (
    id                      BIGINT          NOT NULL AUTO_INCREMENT,
    product_id              BIGINT          NOT NULL,
    quantity                INT             NOT NULL DEFAULT 0,
    reserved_quantity       INT             NOT NULL DEFAULT 0,
    low_stock_threshold     INT             NOT NULL DEFAULT 10,
    version                 BIGINT          NOT NULL DEFAULT 0,
    updated_at              TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_inventory_product_id (product_id),
    CONSTRAINT fk_inventory_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    CONSTRAINT chk_inventory_quantity CHECK (quantity >= 0),
    CONSTRAINT chk_inventory_reserved CHECK (reserved_quantity >= 0),
    CONSTRAINT chk_inventory_available CHECK (quantity >= reserved_quantity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 13. CARTS (1:1 with users)
-- ------------------------------------------------------------
CREATE TABLE carts (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_carts_user_id (user_id),
    CONSTRAINT fk_carts_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 14. CART ITEMS
-- ------------------------------------------------------------
CREATE TABLE cart_items (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    cart_id         BIGINT          NOT NULL,
    product_id      BIGINT          NOT NULL,
    quantity        INT             NOT NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_cart_items_cart_product (cart_id, product_id),
    KEY idx_cart_items_product_id (product_id),
    CONSTRAINT fk_cart_items_cart_id FOREIGN KEY (cart_id) REFERENCES carts (id) ON DELETE CASCADE,
    CONSTRAINT fk_cart_items_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    CONSTRAINT chk_cart_items_quantity CHECK (quantity > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 15. WISHLISTS (1:1 with users)
-- ------------------------------------------------------------
CREATE TABLE wishlists (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    user_id         BIGINT          NOT NULL,
    created_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_wishlists_user_id (user_id),
    CONSTRAINT fk_wishlists_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 16. WISHLIST ITEMS
-- ------------------------------------------------------------
CREATE TABLE wishlist_items (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    wishlist_id     BIGINT          NOT NULL,
    product_id      BIGINT          NOT NULL,
    added_at        TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_wishlist_items_wishlist_product (wishlist_id, product_id),
    KEY idx_wishlist_items_product_id (product_id),
    CONSTRAINT fk_wishlist_items_wishlist_id FOREIGN KEY (wishlist_id) REFERENCES wishlists (id) ON DELETE CASCADE,
    CONSTRAINT fk_wishlist_items_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 17. ORDERS
-- ------------------------------------------------------------
CREATE TABLE orders (
    id                      BIGINT          NOT NULL AUTO_INCREMENT,
    user_id                 BIGINT          NOT NULL,
    order_number            VARCHAR(50)     NOT NULL,
    status                  VARCHAR(30)     NOT NULL DEFAULT 'PENDING',
    subtotal                DECIMAL(12, 2)  NOT NULL,
    tax_amount              DECIMAL(12, 2)  NOT NULL DEFAULT 0.00,
    shipping_amount         DECIMAL(12, 2)  NOT NULL DEFAULT 0.00,
    discount_amount         DECIMAL(12, 2)  NOT NULL DEFAULT 0.00,
    total_amount            DECIMAL(12, 2)  NOT NULL,
    payment_status          VARCHAR(30)     NOT NULL DEFAULT 'PENDING',
    payment_method          VARCHAR(50)     NULL,
    shipping_street         VARCHAR(255)    NOT NULL,
    shipping_city           VARCHAR(100)    NOT NULL,
    shipping_state          VARCHAR(100)    NOT NULL,
    shipping_postal_code    VARCHAR(20)     NOT NULL,
    shipping_country        VARCHAR(100)    NOT NULL,
    notes                   TEXT            NULL,
    created_at              TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at              TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_orders_order_number (order_number),
    KEY idx_orders_user_id (user_id),
    KEY idx_orders_status (status),
    KEY idx_orders_payment_status (payment_status),
    KEY idx_orders_created_at (created_at),
    CONSTRAINT fk_orders_user_id FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT chk_orders_status CHECK (status IN ('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
    CONSTRAINT chk_orders_payment_status CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 18. ORDER ITEMS (with price/name snapshots)
-- ------------------------------------------------------------
CREATE TABLE order_items (
    id              BIGINT          NOT NULL AUTO_INCREMENT,
    order_id        BIGINT          NOT NULL,
    product_id      BIGINT          NOT NULL,
    product_name    VARCHAR(255)    NOT NULL,
    product_sku     VARCHAR(100)    NOT NULL,
    quantity        INT             NOT NULL,
    unit_price      DECIMAL(12, 2)  NOT NULL,
    total_price     DECIMAL(12, 2)  NOT NULL,
    PRIMARY KEY (id),
    KEY idx_order_items_order_id (order_id),
    KEY idx_order_items_product_id (product_id),
    CONSTRAINT fk_order_items_order_id FOREIGN KEY (order_id) REFERENCES orders (id) ON DELETE CASCADE,
    CONSTRAINT fk_order_items_product_id FOREIGN KEY (product_id) REFERENCES products (id),
    CONSTRAINT chk_order_items_quantity CHECK (quantity > 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- 19. REVIEWS
-- ------------------------------------------------------------
CREATE TABLE reviews (
    id                  BIGINT          NOT NULL AUTO_INCREMENT,
    product_id          BIGINT          NOT NULL,
    user_id             BIGINT          NOT NULL,
    rating              TINYINT         NOT NULL,
    title               VARCHAR(200)    NULL,
    comment             TEXT            NULL,
    verified_purchase   BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uk_reviews_product_user (product_id, user_id),
    KEY idx_reviews_product_id (product_id),
    KEY idx_reviews_user_id (user_id),
    KEY idx_reviews_rating (rating),
    CONSTRAINT fk_reviews_product_id FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE,
    CONSTRAINT fk_reviews_user_id FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    CONSTRAINT chk_reviews_rating CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
```

---

## 4. Seed Data

```sql
-- ============================================================
-- Seed Data — Roles & Sample Categories
-- ============================================================

INSERT INTO roles (name, description) VALUES
    ('ROLE_ADMIN',    'Platform administrator with full access'),
    ('ROLE_CUSTOMER', 'Registered customer with shopping access');

INSERT INTO categories (name, slug, description, parent_id, sort_order) VALUES
    ('Electronics',     'electronics',     'Electronic devices and gadgets',  NULL, 1),
    ('Clothing',        'clothing',        'Apparel and fashion items',       NULL, 2),
    ('Home & Garden',   'home-garden',     'Home decor and garden supplies',  NULL, 3),
    ('Books',           'books',           'Books and publications',          NULL, 4),
    ('Smartphones',     'smartphones',     'Mobile phones and accessories',   1,    1),
    ('Laptops',         'laptops',         'Notebook computers',              1,    2),
    ('Men''s Clothing',  'mens-clothing',   'Clothing for men',                2,    1),
    ('Women''s Clothing','womens-clothing', 'Clothing for women',              2,    2);
```

---

## 5. Index Strategy

| Index | Table | Columns | Purpose |
|---|---|---|---|
| uk_roles_name | roles | name | Role lookup |
| uk_users_email | users | email | Login lookup |
| idx_users_role_id | users | role_id | Filter users by role |
| uk_user_profiles_user_id | user_profiles | user_id | Profile lookup |
| idx_addresses_user_id | addresses | user_id | List user addresses |
| uk_refresh_tokens_token | refresh_tokens | token | Token validation |
| idx_refresh_tokens_expiry | refresh_tokens | expiry_date | Cleanup expired tokens |
| uk_categories_slug | categories | slug | URL routing |
| idx_categories_parent_id | categories | parent_id | Tree traversal |
| uk_products_slug | products | slug | SEO URL lookup |
| uk_products_sku | products | sku | SKU lookup |
| idx_products_active | products | active | Filter active products |
| idx_products_price | products | price | Price range filter |
| idx_product_categories_category_id | product_categories | category_id | Products by category |
| uk_inventory_product_id | inventory | product_id | Stock lookup |
| uk_carts_user_id | carts | user_id | Cart lookup |
| uk_cart_items_cart_product | cart_items | cart_id, product_id | Prevent duplicates |
| uk_wishlist_items_wishlist_product | wishlist_items | wishlist_id, product_id | Prevent duplicates |
| uk_orders_order_number | orders | order_number | Order lookup |
| idx_orders_user_id | orders | user_id | User order history |
| idx_orders_status | orders | status | Admin filtering |
| idx_orders_created_at | orders | created_at | Date range reports |
| uk_reviews_product_user | reviews | product_id, user_id | One review per user |

---

## 6. Constraints & Business Rules

| Rule | Enforcement |
|---|---|
| One profile per user | UNIQUE on user_profiles.user_id |
| One cart per user | UNIQUE on carts.user_id |
| One wishlist per user | UNIQUE on wishlists.user_id |
| One inventory record per product | UNIQUE on inventory.product_id |
| One review per user per product | UNIQUE on reviews(product_id, user_id) |
| No duplicate cart items | UNIQUE on cart_items(cart_id, product_id) |
| No duplicate wishlist items | UNIQUE on wishlist_items(wishlist_id, product_id) |
| Stock cannot be negative | CHECK constraint on inventory.quantity |
| Available stock ≥ reserved | CHECK on inventory |
| Order status enum | CHECK constraint on orders.status |
| Payment status enum | CHECK constraint on orders.payment_status |
| Rating 1–5 | CHECK constraint on reviews.rating |
| Cart quantity > 0 | CHECK constraint on cart_items.quantity |
| Cascade delete on user-owned data | ON DELETE CASCADE for profiles, addresses, tokens, cart, wishlist |
| Preserve order history | No CASCADE on orders → users FK (restrict delete) |
