# Software Requirements Specification (SRS)

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |
| **Status** | Approved for Planning |
| **Prepared By** | Architecture Team |

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Overall Description](#2-overall-description)
3. [User Roles & Permissions](#3-user-roles--permissions)
4. [Functional Requirements](#4-functional-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [Use Cases](#6-use-cases)
7. [External Interface Requirements](#7-external-interface-requirements)
8. [System Constraints](#8-system-constraints)
9. [Assumptions & Dependencies](#9-assumptions--dependencies)
10. [Acceptance Criteria](#10-acceptance-criteria)
11. [Glossary](#11-glossary)

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements for a production-ready, enterprise-grade E-Commerce platform. It serves as the authoritative reference for developers, testers, project managers, and stakeholders throughout the software development lifecycle.

### 1.2 Scope

The platform enables:

- **Customers** to browse products, manage profiles, shop via cart/wishlist, checkout, track orders, and submit reviews.
- **Administrators** to manage catalog, users, orders, inventory, and view business reports.
- **The system** to authenticate users securely, validate input, handle errors consistently, and expose RESTful APIs documented via OpenAPI.

**In Scope:**
- Web-based customer storefront (React SPA)
- REST API backend (Spring Boot)
- MySQL relational database
- JWT-based authentication with refresh tokens
- Email notifications (verification, password reset)
- Docker-based local and production deployment
- Admin dashboard and reporting

**Out of Scope (Phase 1):**
- Payment gateway integration (Stripe/PayPal) — payment status tracked manually/simulated
- Multi-vendor/marketplace model
- Mobile native apps (iOS/Android)
- Real-time chat support
- Multi-language/i18n (English only in Phase 1)
- Multi-currency (single currency in Phase 1)

### 1.3 Definitions

See [Section 11: Glossary](#11-glossary).

### 1.4 References

- REST API Design Guidelines (Richardson Maturity Model Level 2)
- OWASP Top 10 Security Guidelines
- JWT RFC 7519
- OpenAPI 3.0 Specification

---

## 2. Overall Description

### 2.1 Product Perspective

The system is a standalone web application composed of three tiers:

```
┌─────────────────┐     HTTPS/REST      ┌─────────────────┐     JDBC       ┌─────────────┐
│  React Frontend │ ◄─────────────────► │  Spring Boot    │ ◄────────────► │   MySQL     │
│  (Vite + SPA)   │     JSON + JWT      │  REST API       │                │  Database   │
└─────────────────┘                     └─────────────────┘                └─────────────┘
                                               │
                                               ▼
                                        ┌─────────────────┐
                                        │  SMTP Email     │
                                        │  Service        │
                                        └─────────────────┘
```

### 2.2 Product Functions (Summary)

| Domain | Functions |
|---|---|
| Authentication | Register, login, logout, token refresh, email verification, password reset |
| User Management | Profile CRUD, password change, address management |
| Catalog | Categories (hierarchical), products, images, inventory |
| Discovery | Search, filter, sort, pagination |
| Shopping | Cart, wishlist |
| Commerce | Checkout, order placement, order tracking, cancellation |
| Social | Product reviews and ratings |
| Administration | Dashboard, user management, order management, reports |

### 2.3 User Classes

| User Class | Description | Technical Access |
|---|---|---|
| **Guest** | Unauthenticated visitor | Public product/category APIs only |
| **Customer** | Registered shopper | Customer APIs + authenticated endpoints |
| **Administrator** | Platform operator | All APIs including admin endpoints |

### 2.4 Operating Environment

| Component | Environment |
|---|---|
| Backend | Java 17, Spring Boot 3.x, deployable as JAR or Docker container |
| Frontend | Modern browsers (Chrome, Firefox, Edge, Safari — last 2 versions) |
| Database | MySQL 8.0+ |
| Server OS | Linux (production), Windows/macOS/Linux (development) |

### 2.5 Design & Implementation Constraints

- Layered architecture: Controller → Service → Repository → Entity
- DTOs mandatory at API boundary — entities never exposed
- All API endpoints prefixed with `/api/v1`
- Database schema managed via Flyway migrations
- Environment-specific configuration via profiles (`dev`, `prod`)
- Secrets stored in environment variables, never in source code

---

## 3. User Roles & Permissions

### 3.1 Role Definitions

#### ROLE_CUSTOMER (Default on registration)
- Browse catalog
- Manage own profile and addresses
- Manage cart and wishlist
- Place and view own orders
- Submit and manage own reviews

#### ROLE_ADMIN
- All CUSTOMER permissions
- Manage categories and products
- Manage inventory
- View and manage all users
- View and update all orders
- Access dashboard and reports

### 3.2 Permission Matrix

| Resource / Action | Guest | Customer | Admin |
|---|---|---|---|
| View products & categories | ✅ | ✅ | ✅ |
| Register / Login | ✅ | ✅ | ✅ |
| Manage profile | ❌ | ✅ (own) | ✅ (own) |
| Manage addresses | ❌ | ✅ (own) | ✅ (own) |
| Cart / Wishlist | ❌ | ✅ | ✅ |
| Place orders | ❌ | ✅ | ✅ |
| View orders | ❌ | ✅ (own) | ✅ (all) |
| Submit reviews | ❌ | ✅ | ✅ |
| Manage products | ❌ | ❌ | ✅ |
| Manage categories | ❌ | ❌ | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| Dashboard & reports | ❌ | ❌ | ✅ |

---

## 4. Functional Requirements

### 4.1 Authentication Module (AUTH)

| ID | Requirement | Priority |
|---|---|---|
| AUTH-01 | System shall allow users to register with email, password, first name, and last name | Must |
| AUTH-02 | System shall validate email uniqueness at registration | Must |
| AUTH-03 | System shall enforce password policy: minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 digit, 1 special character | Must |
| AUTH-04 | System shall hash passwords using BCrypt before storage | Must |
| AUTH-05 | System shall assign ROLE_CUSTOMER to new registrations by default | Must |
| AUTH-06 | System shall send email verification link upon registration | Must |
| AUTH-07 | System shall allow login with email and password | Must |
| AUTH-08 | System shall return JWT access token (15 min expiry) and refresh token (7 day expiry) on successful login | Must |
| AUTH-09 | System shall reject login for unverified email accounts | Must |
| AUTH-10 | System shall reject login for disabled accounts | Must |
| AUTH-11 | System shall provide token refresh endpoint using valid refresh token | Must |
| AUTH-12 | System shall revoke refresh token on logout | Must |
| AUTH-13 | System shall provide forgot-password flow via email link | Must |
| AUTH-14 | System shall allow password reset using single-use token (1 hour expiry) | Must |
| AUTH-15 | System shall allow resend of verification email | Should |
| AUTH-16 | System shall rate-limit authentication endpoints | Should |

### 4.2 User Profile Module (USER)

| ID | Requirement | Priority |
|---|---|---|
| USER-01 | System shall allow authenticated users to view their profile | Must |
| USER-02 | System shall allow users to update first name, last name, phone, avatar URL, date of birth | Must |
| USER-03 | System shall allow users to change password (requires current password) | Must |
| USER-04 | System shall create user profile automatically on registration | Must |
| USER-05 | System shall create empty cart and wishlist on registration | Must |

### 4.3 Address Module (ADDR)

| ID | Requirement | Priority |
|---|---|---|
| ADDR-01 | System shall allow customers to add multiple addresses | Must |
| ADDR-02 | System shall allow customers to update and delete their addresses | Must |
| ADDR-03 | System shall allow one default address per user | Must |
| ADDR-04 | System shall validate required address fields (street, city, state, postal code, country) | Must |
| ADDR-05 | Setting a new default address shall unset previous default | Must |

### 4.4 Category Module (CAT)

| ID | Requirement | Priority |
|---|---|---|
| CAT-01 | System shall support hierarchical categories (parent-child) | Must |
| CAT-02 | System shall expose public read-only category listing | Must |
| CAT-03 | Admin shall create, update, and deactivate categories | Must |
| CAT-04 | Category slug shall be unique and URL-friendly | Must |
| CAT-05 | Deactivating a category shall not delete associated products | Must |
| CAT-06 | System shall prevent circular parent references | Must |

### 4.5 Product Module (PROD)

| ID | Requirement | Priority |
|---|---|---|
| PROD-01 | Admin shall create products with name, description, SKU, price, and categories | Must |
| PROD-02 | Product SKU and slug shall be unique | Must |
| PROD-03 | Admin shall upload/manage multiple product images | Must |
| PROD-04 | Exactly one image may be marked as primary per product | Must |
| PROD-05 | Admin shall manage inventory (quantity, low stock threshold) | Must |
| PROD-06 | System shall support product activation/deactivation | Must |
| PROD-07 | Public API shall list products with pagination | Must |
| PROD-08 | Public API shall support search by name/description | Must |
| PROD-09 | Public API shall filter by category, price range, active status | Must |
| PROD-10 | Public API shall support sorting (price, name, created date) | Must |
| PROD-11 | Product detail shall include images, inventory availability, average rating | Must |

### 4.6 Cart Module (CART)

| ID | Requirement | Priority |
|---|---|---|
| CART-01 | Each customer shall have exactly one cart | Must |
| CART-02 | Customer shall add products to cart with quantity | Must |
| CART-03 | Customer shall update item quantity in cart | Must |
| CART-04 | Customer shall remove items from cart | Must |
| CART-05 | Customer shall clear entire cart | Must |
| CART-06 | System shall validate product availability before adding to cart | Must |
| CART-07 | Cart shall calculate subtotal dynamically | Must |
| CART-08 | Adding duplicate product shall increment quantity, not duplicate row | Must |

### 4.7 Wishlist Module (WISH)

| ID | Requirement | Priority |
|---|---|---|
| WISH-01 | Each customer shall have exactly one wishlist | Must |
| WISH-02 | Customer shall add/remove products from wishlist | Must |
| WISH-03 | Customer shall clear wishlist | Must |
| WISH-04 | Duplicate products shall not appear in wishlist | Must |

### 4.8 Order Module (ORD)

| ID | Requirement | Priority |
|---|---|---|
| ORD-01 | Customer shall checkout cart into an order | Must |
| ORD-02 | Checkout shall require a valid shipping address | Must |
| ORD-03 | System shall snapshot product name, SKU, and price in order items | Must |
| ORD-04 | System shall snapshot shipping address in order record | Must |
| ORD-05 | System shall generate unique order number | Must |
| ORD-06 | System shall decrement inventory on successful checkout | Must |
| ORD-07 | System shall clear cart after successful checkout | Must |
| ORD-08 | Order initial status shall be PENDING | Must |
| ORD-09 | Customer shall view own order history (paginated) | Must |
| ORD-10 | Customer shall cancel order only if status is PENDING or CONFIRMED | Must |
| ORD-11 | Cancelling order shall restore inventory | Must |
| ORD-12 | Admin shall update order status (CONFIRMED → SHIPPED → DELIVERED) | Must |
| ORD-13 | Admin shall view all orders with filters | Must |

### 4.9 Review Module (REV)

| ID | Requirement | Priority |
|---|---|---|
| REV-01 | Authenticated customers shall submit reviews (rating 1–5, optional title/comment) | Must |
| REV-02 | One review per product per user | Must |
| REV-03 | System shall mark review as verified purchase if user ordered the product | Should |
| REV-04 | Public API shall list reviews for a product (paginated) | Must |
| REV-05 | Customer shall update/delete own reviews | Must |
| REV-06 | Product detail shall display average rating and review count | Must |

### 4.10 Admin Module (ADMIN)

| ID | Requirement | Priority |
|---|---|---|
| ADMIN-01 | Dashboard shall display total users, orders, revenue, and low-stock products | Must |
| ADMIN-02 | Admin shall list/search users with pagination | Must |
| ADMIN-03 | Admin shall enable/disable user accounts | Must |
| ADMIN-04 | Admin shall generate sales report by date range | Must |
| ADMIN-05 | Admin shall generate top-selling products report | Must |

### 4.11 System Module (SYS)

| ID | Requirement | Priority |
|---|---|---|
| SYS-01 | System shall provide global exception handling with consistent error format | Must |
| SYS-02 | System shall validate all request DTOs using Bean Validation | Must |
| SYS-03 | System shall log requests, errors, and security events | Must |
| SYS-04 | System shall expose OpenAPI/Swagger documentation | Must |
| SYS-05 | System shall support Docker-based deployment | Must |
| SYS-06 | System shall use Flyway for database migrations | Must |
| SYS-07 | System shall implement CORS for frontend origin | Must |

---

## 5. Non-Functional Requirements

### 5.1 Performance

| ID | Requirement | Target |
|---|---|---|
| NFR-P01 | API response time (95th percentile) for read operations | < 500ms |
| NFR-P02 | API response time (95th percentile) for write operations | < 1000ms |
| NFR-P03 | Product listing with pagination | < 300ms for 10,000 products |
| NFR-P04 | Concurrent authenticated users | 500+ |

### 5.2 Security

| ID | Requirement |
|---|---|
| NFR-S01 | All passwords hashed with BCrypt (strength factor ≥ 12) |
| NFR-S02 | JWT signed with HS256 or RS256; secret from environment |
| NFR-S03 | HTTPS enforced in production |
| NFR-S04 | SQL injection prevention via parameterized queries (JPA) |
| NFR-S05 | XSS prevention via output encoding on frontend |
| NFR-S06 | CSRF disabled for stateless JWT API |
| NFR-S07 | Role-based access control on all protected endpoints |
| NFR-S08 | Sensitive data excluded from logs |
| NFR-S09 | Refresh tokens stored server-side and revocable |

### 5.3 Reliability & Availability

| ID | Requirement | Target |
|---|---|---|
| NFR-R01 | System uptime (production) | 99.5% |
| NFR-R02 | Database backup frequency | Daily |
| NFR-R03 | Graceful error handling — no stack traces exposed to client | Required |

### 5.4 Scalability

| ID | Requirement |
|---|---|
| NFR-SC01 | Backend stateless — horizontally scalable |
| NFR-SC02 | Database connection pooling (HikariCP) |
| NFR-SC03 | Pagination mandatory on all list endpoints |

### 5.5 Maintainability

| ID | Requirement |
|---|---|
| NFR-M01 | Code follows SOLID principles and layered architecture |
| NFR-M02 | Unit test coverage ≥ 70% for service layer |
| NFR-M03 | All public APIs documented in OpenAPI |
| NFR-M04 | Database schema version-controlled via Flyway |

### 5.6 Usability

| ID | Requirement |
|---|---|
| NFR-U01 | Responsive UI for desktop and tablet |
| NFR-U02 | Form validation with clear error messages |
| NFR-U03 | Loading states and error feedback on all async operations |

### 5.7 Compatibility

| ID | Requirement |
|---|---|
| NFR-C01 | Browsers: Chrome, Firefox, Edge, Safari (last 2 versions) |
| NFR-C02 | API versioned via URL prefix (`/api/v1`) |

---

## 6. Use Cases

### UC-01: User Registration

| Field | Description |
|---|---|
| **Actor** | Guest |
| **Precondition** | User not registered |
| **Main Flow** | 1. User submits registration form → 2. System validates input → 3. System creates user, profile, cart, wishlist → 4. System sends verification email → 5. User verifies email → 6. Account activated |
| **Alternate Flow** | Email already exists → 409 Conflict returned |
| **Postcondition** | User account created with ROLE_CUSTOMER |

### UC-02: User Login

| Field | Description |
|---|---|
| **Actor** | Guest / Customer |
| **Precondition** | Account exists and is verified and enabled |
| **Main Flow** | 1. User submits credentials → 2. System validates → 3. Returns access + refresh tokens |
| **Alternate Flow** | Invalid credentials → 401; Unverified email → 403; Disabled account → 403 |

### UC-03: Browse Products

| Field | Description |
|---|---|
| **Actor** | Guest, Customer, Admin |
| **Main Flow** | 1. User navigates to product listing → 2. Applies search/filter/sort → 3. System returns paginated results |
| **Postcondition** | Products displayed with images, price, availability |

### UC-04: Add to Cart & Checkout

| Field | Description |
|---|---|
| **Actor** | Customer |
| **Precondition** | Authenticated, cart has items, sufficient stock |
| **Main Flow** | 1. Add items to cart → 2. Proceed to checkout → 3. Select shipping address → 4. Confirm order → 5. System creates order, decrements stock, clears cart |
| **Alternate Flow** | Insufficient stock → 400; Empty cart → 400 |

### UC-05: Admin Manage Product

| Field | Description |
|---|---|
| **Actor** | Admin |
| **Main Flow** | 1. Admin creates product → 2. Uploads images → 3. Sets inventory → 4. Assigns categories → 5. Activates product |

### UC-06: Admin Update Order Status

| Field | Description |
|---|---|
| **Actor** | Admin |
| **Main Flow** | 1. Admin views order → 2. Updates status to SHIPPED → 3. System records update |

---

## 7. External Interface Requirements

### 7.1 User Interface (Frontend)

- Single Page Application built with React 19
- Responsive layout with Tailwind CSS
- Route-based navigation with React Router
- JWT stored in memory (access) and httpOnly cookie or secure storage (refresh — implementation decision in Module 2)

### 7.2 REST API Interface

- Base URL: `/api/v1`
- Content-Type: `application/json`
- Authentication: `Authorization: Bearer <access_token>`
- Pagination: `page`, `size`, `sort` query parameters
- Standard HTTP status codes

### 7.3 Email Interface

- SMTP-compatible email service
- Templates: email verification, password reset, order confirmation (Phase 2)

### 7.4 Database Interface

- MySQL 8.0+ via JDBC (HikariCP connection pool)
- Flyway migrations for schema management

---

## 8. System Constraints

| Constraint | Description |
|---|---|
| Technology stack | Fixed per project specification (Java 17, Spring Boot 3, React 19, MySQL) |
| Budget | Open-source technologies only |
| Timeline | Module-by-module delivery with approval gates |
| Regulatory | GDPR-ready data handling (user can update/delete profile data) |

---

## 9. Assumptions & Dependencies

### Assumptions
- SMTP server available for email delivery
- MySQL instance available for development and production
- Single currency (USD) for Phase 1
- Payment processing simulated (status set manually by admin)

### Dependencies
- Java 17 JDK
- Node.js 20+ LTS
- Maven 3.9+
- Docker & Docker Compose (optional but recommended)
- MySQL 8.0+

---

## 10. Acceptance Criteria

### Phase 1 Release Criteria

- [ ] All Must-priority functional requirements implemented
- [ ] All authentication flows working end-to-end
- [ ] Customer can browse, cart, checkout, and track orders
- [ ] Admin can manage catalog, users, orders, and view reports
- [ ] API documented in Swagger UI
- [ ] Global exception handler returns consistent errors
- [ ] Docker Compose starts full stack locally
- [ ] Unit tests pass with ≥ 70% service layer coverage
- [ ] No critical/high security vulnerabilities

---

## 11. Glossary

| Term | Definition |
|---|---|
| **JWT** | JSON Web Token — compact, URL-safe token for stateless authentication |
| **Refresh Token** | Long-lived token used to obtain new access tokens |
| **DTO** | Data Transfer Object — object for API request/response, decoupled from entities |
| **SKU** | Stock Keeping Unit — unique product identifier |
| **Snapshot** | Copy of data at a point in time (used in orders to preserve historical pricing) |
| **RBAC** | Role-Based Access Control |
| **Flyway** | Database migration tool for version-controlled schema changes |
| **SPA** | Single Page Application |
