# Project Roadmap

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |
| **Approach** | Module-by-module with approval gates |
| **Estimated Duration** | 14 modules |

---

## Overview

```mermaid
gantt
    title E-Commerce Platform Roadmap
    dateFormat YYYY-MM-DD
    axisFormat %b %d

    section Foundation
    Module 1 - Scaffolding           :m1, 2026-07-21, 2d
    Module 2 - Authentication        :m2, after m1, 3d

    section Backend Core
    Module 3 - User & Address        :m3, after m2, 2d
    Module 4 - Categories            :m4, after m3, 2d
    Module 5 - Products & Inventory  :m5, after m4, 3d
    Module 6 - Cart & Wishlist       :m6, after m5, 2d
    Module 7 - Orders & Checkout     :m7, after m6, 3d
    Module 8 - Reviews               :m8, after m7, 2d
    Module 9 - Admin & Reports       :m9, after m8, 3d

    section Frontend
    Module 10 - Frontend Setup       :m10, after m9, 2d
    Module 11 - Auth & Layout UI     :m11, after m10, 3d
    Module 12 - Catalog & Cart UI    :m12, after m11, 4d
    Module 13 - Checkout & Profile   :m13, after m12, 3d
    Module 14 - Admin Dashboard UI   :m14, after m13, 4d
```

---

## Phase 1: Foundation (Modules 1–2)

### Module 1: Project Scaffolding

**Goal:** Establish the project skeleton with all infrastructure in place.

| Task | Deliverable |
|---|---|
| Initialize Maven Spring Boot 3 project | `pom.xml` with all dependencies |
| Configure application profiles | `application.yml`, `application-dev.yml`, `application-prod.yml` |
| Set up package structure | All packages created (empty classes where needed) |
| Configure Flyway migrations | V1 schema + V2 seed data |
| Implement BaseEntity | Audit fields (createdAt, updatedAt) |
| Implement GlobalExceptionHandler | Consistent error response format |
| Configure OpenAPI/Swagger | Swagger UI at `/swagger-ui.html` |
| Configure CORS | Allow frontend origin |
| Configure logging | Logback with profile-specific levels |
| Docker setup | `docker-compose.yml` (MySQL + backend) |
| Environment template | `.env.example` |
| Health check endpoint | `/actuator/health` |

**Exit Criteria:**
- [ ] Application starts without errors
- [ ] Flyway creates all 19 tables
- [ ] Swagger UI accessible
- [ ] Docker Compose starts MySQL + backend
- [ ] Global exception handler returns structured errors

---

### Module 2: Authentication

**Goal:** Complete auth system with JWT, refresh tokens, email flows.

| Task | Deliverable |
|---|---|
| Role & User entities | JPA entities with relationships |
| UserRepository & RoleRepository | Spring Data JPA |
| JwtTokenProvider | Generate/validate access & refresh tokens |
| JwtAuthenticationFilter | Bearer token extraction & validation |
| SecurityConfig | Route permissions, filter chain |
| CustomUserDetailsService | Load user for Spring Security |
| AuthService + AuthServiceImpl | Register, login, refresh, logout |
| EmailService | Send verification & reset emails |
| Token entities & repositories | RefreshToken, PasswordResetToken, EmailVerificationToken |
| AuthController | 8 auth endpoints |
| Request/Response DTOs | Register, Login, Auth response DTOs |
| Input validation | Password policy, email format |
| Unit tests | AuthServiceTest |

**Exit Criteria:**
- [ ] Register → verify email → login flow works
- [ ] JWT access + refresh token issued on login
- [ ] Token refresh works
- [ ] Forgot/reset password flow works
- [ ] Protected endpoints reject unauthenticated requests
- [ ] Swagger documents all auth endpoints

---

## Phase 2: Backend Core (Modules 3–9)

### Module 3: User Profile & Addresses

**Goal:** Profile management and address CRUD.

| Task | Deliverable |
|---|---|
| UserProfile entity (1:1) | Auto-created on registration |
| Address entity | Multiple addresses per user |
| UserService + AddressService | Profile update, password change, address CRUD |
| UserController + AddressController | 9 endpoints |
| Auto-create cart & wishlist on registration | Hook in AuthService |
| Default address logic | Only one default per user |

**Exit Criteria:**
- [ ] GET/PUT `/users/me` works
- [ ] Password change with current password validation
- [ ] Full address CRUD with default management
- [ ] Cart and wishlist auto-created on register

---

### Module 4: Categories

**Goal:** Hierarchical category management.

| Task | Deliverable |
|---|---|
| Category entity | Self-referencing parent_id |
| CategoryRepository | Custom query for tree/flat listing |
| CategoryService | CRUD + circular reference prevention |
| CategoryController | 6 endpoints (3 public, 3 admin) |
| CategoryMapper | Entity ↔ DTO with children |

**Exit Criteria:**
- [ ] Public category tree listing
- [ ] Admin CRUD with parent assignment
- [ ] Soft delete (deactivate)
- [ ] Circular parent reference prevented

---

### Module 5: Products & Inventory

**Goal:** Product catalog with images, inventory, search/filter.

| Task | Deliverable |
|---|---|
| Product, ProductImage, Inventory entities | All relationships |
| ProductRepository | Custom queries (search, filter, sort) |
| ProductService | CRUD, image management, inventory |
| ProductController | 9 endpoints |
| ProductMapper | Summary + detail DTOs |
| Search & filter | By name, category, price range |
| Pagination & sorting | Spring Pageable |
| Inventory optimistic locking | @Version on Inventory |

**Exit Criteria:**
- [ ] Admin product CRUD with categories
- [ ] Image management (add/remove/set primary)
- [ ] Inventory update with stock tracking
- [ ] Public listing with search, filter, sort, pagination
- [ ] Product detail with images, inventory, rating

---

### Module 6: Cart & Wishlist

**Goal:** Shopping cart and wishlist management.

| Task | Deliverable |
|---|---|
| Cart, CartItem, Wishlist, WishlistItem entities | Relationships |
| CartService + WishlistService | Add, update, remove, clear |
| CartController + WishlistController | 9 endpoints |
| Stock validation | Check availability on add/update |
| Duplicate prevention | Unique constraints enforced |
| Subtotal calculation | Dynamic in cart response |

**Exit Criteria:**
- [ ] Add/update/remove cart items
- [ ] Stock validation prevents over-ordering
- [ ] Wishlist add/remove with duplicate prevention
- [ ] Cart subtotal calculated correctly

---

### Module 7: Orders & Checkout

**Goal:** Checkout flow with order management.

| Task | Deliverable |
|---|---|
| Order, OrderItem entities | With snapshot fields |
| OrderService | Checkout, list, detail, cancel |
| OrderController | 4 customer endpoints |
| Checkout logic | Validate cart, snapshot prices/address, decrement stock |
| Order number generation | Unique format (ORD-YYYYMMDD-NNNNN) |
| Cancel with stock restore | Only PENDING/CONFIRMED |
| Tax & shipping calculation | Configurable rates |

**Exit Criteria:**
- [ ] Checkout creates order from cart
- [ ] Price/name/address snapshotted in order
- [ ] Inventory decremented on checkout
- [ ] Cart cleared after checkout
- [ ] Order cancellation restores inventory
- [ ] Order history paginated

---

### Module 8: Reviews

**Goal:** Product review and rating system.

| Task | Deliverable |
|---|---|
| Review entity | Unique per product per user |
| ReviewService | Submit, update, delete, list |
| ReviewController | 4 endpoints |
| Verified purchase check | Cross-reference with orders |
| Average rating calculation | Aggregated in product detail |

**Exit Criteria:**
- [ ] Submit review (1 per product per user)
- [ ] Verified purchase badge when applicable
- [ ] Average rating displayed on product
- [ ] Paginated review listing

---

### Module 9: Admin Dashboard & Reports

**Goal:** Admin operations and business intelligence.

| Task | Deliverable |
|---|---|
| AdminService | Dashboard KPIs, user management, reports |
| AdminController | 8 admin endpoints |
| Dashboard aggregation | Users, orders, revenue, low stock |
| Sales report | Date range with grouping |
| Top products report | By units sold / revenue |
| Order status management | Valid state transitions |
| User enable/disable | Account management |

**Exit Criteria:**
- [ ] Dashboard shows accurate KPIs
- [ ] Admin can manage all orders and users
- [ ] Sales report with date range filtering
- [ ] Top products report
- [ ] Order status transitions enforced

---

## Phase 3: Frontend (Modules 10–14)

### Module 10: Frontend Scaffolding

**Goal:** React app foundation with routing and API layer.

| Task | Deliverable |
|---|---|
| Vite + React 19 project | `package.json`, configs |
| Tailwind CSS setup | Config + base styles |
| Axios instance | Interceptors for JWT |
| API service layer | All service files |
| React Router setup | Route definitions |
| AuthContext | Token management |
| Layout components | Header, Footer, MainLayout |
| Docker frontend | Dockerfile + compose update |

**Exit Criteria:**
- [ ] App starts with Vite dev server
- [ ] Tailwind styling works
- [ ] API calls reach backend
- [ ] Routes render correctly

---

### Module 11: Authentication & Layout UI

| Task | Deliverable |
|---|---|
| Login, Register pages | Forms with validation |
| Forgot/Reset password pages | Email flow UI |
| Email verification page | Token handling |
| ProtectedRoute component | Role-based routing |
| Header with auth state | Login/logout, user menu |
| Admin layout with sidebar | Separate admin navigation |

**Exit Criteria:**
- [ ] Full auth flow in UI
- [ ] Protected routes redirect unauthenticated users
- [ ] Admin routes restricted to admin role

---

### Module 12: Catalog & Cart UI

| Task | Deliverable |
|---|---|
| Home page | Featured products, categories |
| Product listing page | Search, filter, sort, pagination |
| Product detail page | Images, reviews, add to cart |
| Category page | Products by category |
| Cart page | Items, quantities, subtotal |
| Wishlist page | Saved products |
| CartContext | Global cart state |

**Exit Criteria:**
- [ ] Browse, search, filter products
- [ ] Product detail with reviews
- [ ] Cart management (add, update, remove)
- [ ] Wishlist management

---

### Module 13: Checkout & Profile UI

| Task | Deliverable |
|---|---|
| Checkout page | Address selection, order summary |
| Profile page | Edit profile, change password |
| Addresses page | CRUD with default management |
| Orders page | Order history list |
| Order detail page | Status, items, cancel |

**Exit Criteria:**
- [ ] Complete checkout flow
- [ ] Profile and address management
- [ ] Order history and detail views
- [ ] Order cancellation from UI

---

### Module 14: Admin Dashboard UI

| Task | Deliverable |
|---|---|
| Dashboard page | KPI cards, recent orders, low stock |
| Product management | List, create, edit, images |
| Category management | Tree view, CRUD |
| Order management | List, status update |
| User management | List, enable/disable |
| Reports page | Sales chart, top products |

**Exit Criteria:**
- [ ] Full admin dashboard functional
- [ ] Product and category CRUD in UI
- [ ] Order and user management
- [ ] Reports with date filtering

---

## Module Dependency Graph

```mermaid
flowchart TD
    M1[Module 1: Scaffolding] --> M2[Module 2: Authentication]
    M2 --> M3[Module 3: User & Address]
    M3 --> M4[Module 4: Categories]
    M4 --> M5[Module 5: Products]
    M5 --> M6[Module 6: Cart & Wishlist]
    M6 --> M7[Module 7: Orders]
    M5 --> M8[Module 8: Reviews]
    M7 --> M9[Module 9: Admin]
    M8 --> M9
    M9 --> M10[Module 10: Frontend Setup]
    M10 --> M11[Module 11: Auth UI]
    M11 --> M12[Module 12: Catalog UI]
    M12 --> M13[Module 13: Checkout UI]
    M13 --> M14[Module 14: Admin UI]
```

---

## Approval Workflow

Each module follows this cycle:

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌──────────────┐
│  Explain    │────►│  Implement   │────►│  Demo/Test  │────►│  Your        │
│  module     │     │  module      │     │  module     │     │  Approval    │
└─────────────┘     └──────────────┘     └─────────────┘     └──────────────┘
                                                                     │
                                                                     ▼
                                                              Next Module
```

1. **Explain** — I describe what will be built before writing code
2. **Implement** — Code is written following the architecture
3. **Demo/Test** — Module is tested and demonstrated
4. **Approval** — You review and approve before proceeding

---

## Risk Mitigation

| Risk | Mitigation |
|---|---|
| Scope creep | Strict module boundaries; out-of-scope items logged for Phase 2 |
| Integration issues | Docker Compose for consistent local environment |
| Security gaps | Security review after Module 2; OWASP checklist |
| Performance | Pagination on all lists; indexes defined upfront |
| Data integrity | Snapshot pattern for orders; optimistic locking for inventory |

---

## Post-Phase 1 Enhancements (Future)

| Feature | Priority |
|---|---|
| Payment gateway (Stripe) | High |
| Email order confirmation | High |
| File upload (local/S3) | Medium |
| Redis caching | Medium |
| Rate limiting | Medium |
| Multi-language (i18n) | Low |
| Product variants (size/color) | Low |
| Coupon/discount system | Low |
| Notification system | Low |
