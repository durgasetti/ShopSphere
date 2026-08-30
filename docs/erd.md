# Entity Relationship Diagram (ERD)

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |
| **Total Entities** | 19 |
| **Total Relationships** | 21 |

---

## 1. Complete ERD

```mermaid
erDiagram
    ROLES ||--o{ USERS : "assigned_to"
    USERS ||--|| USER_PROFILES : "has"
    USERS ||--o{ ADDRESSES : "owns"
    USERS ||--o{ REFRESH_TOKENS : "has"
    USERS ||--o{ PASSWORD_RESET_TOKENS : "has"
    USERS ||--o{ EMAIL_VERIFICATION_TOKENS : "has"
    USERS ||--|| CARTS : "owns"
    USERS ||--|| WISHLISTS : "owns"
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ REVIEWS : "writes"

    CATEGORIES ||--o{ CATEGORIES : "parent_of"
    CATEGORIES }o--o{ PRODUCTS : "belongs_to"

    PRODUCTS ||--o{ PRODUCT_IMAGES : "has"
    PRODUCTS ||--|| INVENTORY : "stocked_as"
    PRODUCTS ||--o{ CART_ITEMS : "added_to"
    PRODUCTS ||--o{ WISHLIST_ITEMS : "saved_in"
    PRODUCTS ||--o{ ORDER_ITEMS : "ordered_as"
    PRODUCTS ||--o{ REVIEWS : "reviewed_in"

    CARTS ||--o{ CART_ITEMS : "contains"
    WISHLISTS ||--o{ WISHLIST_ITEMS : "contains"
    ORDERS ||--o{ ORDER_ITEMS : "contains"

    ROLES {
        bigint id PK
        varchar name UK "ROLE_ADMIN | ROLE_CUSTOMER"
        varchar description
        timestamp created_at
        timestamp updated_at
    }

    USERS {
        bigint id PK
        varchar email UK
        varchar password "BCrypt hashed"
        bigint role_id FK
        boolean email_verified
        boolean enabled
        timestamp created_at
        timestamp updated_at
    }

    USER_PROFILES {
        bigint id PK
        bigint user_id FK_UK
        varchar first_name
        varchar last_name
        varchar phone
        varchar avatar_url
        date date_of_birth
        timestamp created_at
        timestamp updated_at
    }

    ADDRESSES {
        bigint id PK
        bigint user_id FK
        varchar label "Home | Work | Other"
        varchar street
        varchar city
        varchar state
        varchar postal_code
        varchar country
        boolean is_default
        timestamp created_at
        timestamp updated_at
    }

    REFRESH_TOKENS {
        bigint id PK
        bigint user_id FK
        varchar token UK
        timestamp expiry_date
        boolean revoked
        timestamp created_at
    }

    PASSWORD_RESET_TOKENS {
        bigint id PK
        bigint user_id FK
        varchar token UK
        timestamp expiry_date
        boolean used
        timestamp created_at
    }

    EMAIL_VERIFICATION_TOKENS {
        bigint id PK
        bigint user_id FK
        varchar token UK
        timestamp expiry_date
        boolean used
        timestamp created_at
    }

    CATEGORIES {
        bigint id PK
        varchar name
        varchar slug UK
        text description
        bigint parent_id FK "self-ref, nullable"
        varchar image_url
        boolean active
        int sort_order
        timestamp created_at
        timestamp updated_at
    }

    PRODUCTS {
        bigint id PK
        varchar name
        varchar slug UK
        text description
        varchar sku UK
        decimal price
        decimal compare_at_price
        decimal weight
        boolean active
        timestamp created_at
        timestamp updated_at
    }

    PRODUCT_CATEGORIES {
        bigint product_id PK_FK
        bigint category_id PK_FK
    }

    PRODUCT_IMAGES {
        bigint id PK
        bigint product_id FK
        varchar url
        varchar alt_text
        int sort_order
        boolean is_primary
        timestamp created_at
    }

    INVENTORY {
        bigint id PK
        bigint product_id FK_UK
        int quantity
        int reserved_quantity
        int low_stock_threshold
        bigint version "optimistic lock"
        timestamp updated_at
    }

    CARTS {
        bigint id PK
        bigint user_id FK_UK
        timestamp created_at
        timestamp updated_at
    }

    CART_ITEMS {
        bigint id PK
        bigint cart_id FK
        bigint product_id FK
        int quantity
        timestamp created_at
        timestamp updated_at
    }

    WISHLISTS {
        bigint id PK
        bigint user_id FK_UK
        timestamp created_at
        timestamp updated_at
    }

    WISHLIST_ITEMS {
        bigint id PK
        bigint wishlist_id FK
        bigint product_id FK
        timestamp added_at
    }

    ORDERS {
        bigint id PK
        bigint user_id FK
        varchar order_number UK
        varchar status "PENDING|CONFIRMED|SHIPPED|DELIVERED|CANCELLED"
        decimal subtotal
        decimal tax_amount
        decimal shipping_amount
        decimal discount_amount
        decimal total_amount
        varchar payment_status "PENDING|PAID|FAILED|REFUNDED"
        varchar payment_method
        varchar shipping_street "snapshot"
        varchar shipping_city "snapshot"
        varchar shipping_state "snapshot"
        varchar shipping_postal_code "snapshot"
        varchar shipping_country "snapshot"
        text notes
        timestamp created_at
        timestamp updated_at
    }

    ORDER_ITEMS {
        bigint id PK
        bigint order_id FK
        bigint product_id FK
        varchar product_name "snapshot"
        varchar product_sku "snapshot"
        int quantity
        decimal unit_price "snapshot"
        decimal total_price
    }

    REVIEWS {
        bigint id PK
        bigint product_id FK
        bigint user_id FK
        tinyint rating "1-5"
        varchar title
        text comment
        boolean verified_purchase
        timestamp created_at
        timestamp updated_at
    }
```

---

## 2. Relationship Details

### 2.1 Authentication Domain

```mermaid
erDiagram
    ROLES ||--o{ USERS : "role_id"
    USERS ||--o{ REFRESH_TOKENS : "user_id"
    USERS ||--o{ PASSWORD_RESET_TOKENS : "user_id"
    USERS ||--o{ EMAIL_VERIFICATION_TOKENS : "user_id"
```

| From | To | Cardinality | JPA Annotation | Delete Rule |
|---|---|---|---|---|
| Role | User | 1:N | `@OneToMany` / `@ManyToOne` | RESTRICT |
| User | RefreshToken | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| User | PasswordResetToken | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| User | EmailVerificationToken | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |

### 2.2 User Domain

```mermaid
erDiagram
    USERS ||--|| USER_PROFILES : "user_id"
    USERS ||--o{ ADDRESSES : "user_id"
    USERS ||--|| CARTS : "user_id"
    USERS ||--|| WISHLISTS : "user_id"
```

| From | To | Cardinality | JPA Annotation | Delete Rule |
|---|---|---|---|---|
| User | UserProfile | 1:1 | `@OneToOne` | CASCADE |
| User | Address | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| User | Cart | 1:1 | `@OneToOne` | CASCADE |
| User | Wishlist | 1:1 | `@OneToOne` | CASCADE |

### 2.3 Catalog Domain

```mermaid
erDiagram
    CATEGORIES ||--o{ CATEGORIES : "parent_id"
    CATEGORIES }o--o{ PRODUCTS : "product_categories"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "product_id"
    PRODUCTS ||--|| INVENTORY : "product_id"
```

| From | To | Cardinality | JPA Annotation | Delete Rule |
|---|---|---|---|---|
| Category | Category (parent) | N:1 self | `@ManyToOne` / `@OneToMany` | SET NULL |
| Category | Product | M:N | `@ManyToMany` + join table | CASCADE |
| Product | ProductImage | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| Product | Inventory | 1:1 | `@OneToOne` | CASCADE |

### 2.4 Commerce Domain

```mermaid
erDiagram
    CARTS ||--o{ CART_ITEMS : "cart_id"
    PRODUCTS ||--o{ CART_ITEMS : "product_id"
    WISHLISTS ||--o{ WISHLIST_ITEMS : "wishlist_id"
    PRODUCTS ||--o{ WISHLIST_ITEMS : "product_id"
    USERS ||--o{ ORDERS : "user_id"
    ORDERS ||--o{ ORDER_ITEMS : "order_id"
    PRODUCTS ||--o{ ORDER_ITEMS : "product_id"
```

| From | To | Cardinality | JPA Annotation | Delete Rule |
|---|---|---|---|---|
| Cart | CartItem | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| Product | CartItem | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| Wishlist | WishlistItem | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| Product | WishlistItem | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| User | Order | 1:N | `@OneToMany` / `@ManyToOne` | RESTRICT |
| Order | OrderItem | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| Product | OrderItem | 1:N | `@OneToMany` / `@ManyToOne` | RESTRICT |

### 2.5 Review Domain

```mermaid
erDiagram
    PRODUCTS ||--o{ REVIEWS : "product_id"
    USERS ||--o{ REVIEWS : "user_id"
```

| From | To | Cardinality | JPA Annotation | Delete Rule |
|---|---|---|---|---|
| Product | Review | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |
| User | Review | 1:N | `@OneToMany` / `@ManyToOne` | CASCADE |

---

## 3. Domain Grouping Diagram

```mermaid
flowchart TB
    subgraph AUTH["Authentication Domain"]
        R[roles]
        U[users]
        RT[refresh_tokens]
        PRT[password_reset_tokens]
        EVT[email_verification_tokens]
        R --> U
        U --> RT
        U --> PRT
        U --> EVT
    end

    subgraph USER["User Domain"]
        UP[user_profiles]
        A[addresses]
        U --> UP
        U --> A
    end

    subgraph CATALOG["Catalog Domain"]
        C[categories]
        P[products]
        PC[product_categories]
        PI[product_images]
        INV[inventory]
        C --> C
        C --> PC
        P --> PC
        P --> PI
        P --> INV
    end

    subgraph SHOPPING["Shopping Domain"]
        CT[carts]
        CI[cart_items]
        W[wishlists]
        WI[wishlist_items]
        U --> CT
        CT --> CI
        P --> CI
        U --> W
        W --> WI
        P --> WI
    end

    subgraph COMMERCE["Commerce Domain"]
        O[orders]
        OI[order_items]
        U --> O
        O --> OI
        P --> OI
    end

    subgraph SOCIAL["Review Domain"]
        REV[reviews]
        P --> REV
        U --> REV
    end
```

---

## 4. Key Design Decisions

| Decision | Rationale |
|---|---|
| **Separate `user_profiles` table** | Keeps authentication data (users) separate from profile data; supports lazy loading |
| **`product_categories` join table** | Products can belong to multiple categories (e.g., "Smartphone" in both "Electronics" and "Sale") |
| **`inventory` as separate 1:1 table** | Isolates stock management; enables optimistic locking (`version` column) without locking product reads |
| **Address snapshot in `orders`** | Shipping address at time of purchase is immutable even if user later edits/deletes address |
| **Price/name snapshot in `order_items`** | Historical order accuracy if product price or name changes later |
| **Token tables separate from users** | Supports multiple active refresh tokens, token expiry cleanup, and single-use reset/verification tokens |
| **`version` on inventory** | JPA `@Version` for optimistic concurrency control during checkout |
| **No duplicate columns** | User name stored only in `user_profiles`; product price stored only in `products` (snapshots only in order_items) |
