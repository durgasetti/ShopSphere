# Complete Folder Structure

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |

---

## Root Structure

```
ECommerce/
├── backend/                          # Spring Boot REST API
├── frontend/                         # React SPA
├── database/                         # SQL scripts & seeds
├── docs/                             # Project documentation
├── docker/                           # Docker configuration
├── .env.example                      # Environment variable template
├── .gitignore                        # Git ignore rules
└── README.md                         # Project overview
```

---

## Backend (`backend/`)

```
backend/
├── pom.xml
├── .gitignore
└── src/
    ├── main/
    │   ├── java/com/ecommerce/
    │   │   │
    │   │   ├── ECommerceApplication.java
    │   │   │
    │   │   ├── config/
    │   │   │   ├── SecurityConfig.java
    │   │   │   ├── JwtConfig.java
    │   │   │   ├── OpenApiConfig.java
    │   │   │   ├── CorsConfig.java
    │   │   │   ├── AuditConfig.java
    │   │   │   └── EmailConfig.java
    │   │   │
    │   │   ├── security/
    │   │   │   ├── JwtAuthenticationFilter.java
    │   │   │   ├── JwtTokenProvider.java
    │   │   │   ├── CustomUserDetailsService.java
    │   │   │   └── UserPrincipal.java
    │   │   │
    │   │   ├── controller/
    │   │   │   ├── AuthController.java
    │   │   │   ├── UserController.java
    │   │   │   ├── AddressController.java
    │   │   │   ├── CategoryController.java
    │   │   │   ├── ProductController.java
    │   │   │   ├── CartController.java
    │   │   │   ├── WishlistController.java
    │   │   │   ├── OrderController.java
    │   │   │   ├── ReviewController.java
    │   │   │   └── AdminController.java
    │   │   │
    │   │   ├── service/
    │   │   │   ├── AuthService.java
    │   │   │   ├── UserService.java
    │   │   │   ├── EmailService.java
    │   │   │   ├── AddressService.java
    │   │   │   ├── CategoryService.java
    │   │   │   ├── ProductService.java
    │   │   │   ├── CartService.java
    │   │   │   ├── WishlistService.java
    │   │   │   ├── OrderService.java
    │   │   │   ├── ReviewService.java
    │   │   │   └── AdminService.java
    │   │   │
    │   │   ├── service/impl/
    │   │   │   ├── AuthServiceImpl.java
    │   │   │   ├── UserServiceImpl.java
    │   │   │   ├── EmailServiceImpl.java
    │   │   │   ├── AddressServiceImpl.java
    │   │   │   ├── CategoryServiceImpl.java
    │   │   │   ├── ProductServiceImpl.java
    │   │   │   ├── CartServiceImpl.java
    │   │   │   ├── WishlistServiceImpl.java
    │   │   │   ├── OrderServiceImpl.java
    │   │   │   ├── ReviewServiceImpl.java
    │   │   │   └── AdminServiceImpl.java
    │   │   │
    │   │   ├── repository/
    │   │   │   ├── RoleRepository.java
    │   │   │   ├── UserRepository.java
    │   │   │   ├── UserProfileRepository.java
    │   │   │   ├── AddressRepository.java
    │   │   │   ├── RefreshTokenRepository.java
    │   │   │   ├── PasswordResetTokenRepository.java
    │   │   │   ├── EmailVerificationTokenRepository.java
    │   │   │   ├── CategoryRepository.java
    │   │   │   ├── ProductRepository.java
    │   │   │   ├── ProductImageRepository.java
    │   │   │   ├── InventoryRepository.java
    │   │   │   ├── CartRepository.java
    │   │   │   ├── CartItemRepository.java
    │   │   │   ├── WishlistRepository.java
    │   │   │   ├── WishlistItemRepository.java
    │   │   │   ├── OrderRepository.java
    │   │   │   ├── OrderItemRepository.java
    │   │   │   └── ReviewRepository.java
    │   │   │
    │   │   ├── entity/
    │   │   │   ├── BaseEntity.java
    │   │   │   ├── Role.java
    │   │   │   ├── User.java
    │   │   │   ├── UserProfile.java
    │   │   │   ├── Address.java
    │   │   │   ├── RefreshToken.java
    │   │   │   ├── PasswordResetToken.java
    │   │   │   ├── EmailVerificationToken.java
    │   │   │   ├── Category.java
    │   │   │   ├── Product.java
    │   │   │   ├── ProductImage.java
    │   │   │   ├── Inventory.java
    │   │   │   ├── Cart.java
    │   │   │   ├── CartItem.java
    │   │   │   ├── Wishlist.java
    │   │   │   ├── WishlistItem.java
    │   │   │   ├── Order.java
    │   │   │   ├── OrderItem.java
    │   │   │   └── Review.java
    │   │   │
    │   │   ├── dto/
    │   │   │   ├── request/
    │   │   │   │   ├── RegisterRequest.java
    │   │   │   │   ├── LoginRequest.java
    │   │   │   │   ├── RefreshTokenRequest.java
    │   │   │   │   ├── ForgotPasswordRequest.java
    │   │   │   │   ├── ResetPasswordRequest.java
    │   │   │   │   ├── ChangePasswordRequest.java
    │   │   │   │   ├── UpdateProfileRequest.java
    │   │   │   │   ├── AddressRequest.java
    │   │   │   │   ├── CategoryRequest.java
    │   │   │   │   ├── ProductRequest.java
    │   │   │   │   ├── ProductImageRequest.java
    │   │   │   │   ├── InventoryUpdateRequest.java
    │   │   │   │   ├── CartItemRequest.java
    │   │   │   │   ├── CheckoutRequest.java
    │   │   │   │   ├── ReviewRequest.java
    │   │   │   │   ├── OrderStatusUpdateRequest.java
    │   │   │   │   └── UserStatusUpdateRequest.java
    │   │   │   │
    │   │   │   └── response/
    │   │   │       ├── AuthResponse.java
    │   │   │       ├── TokenRefreshResponse.java
    │   │   │       ├── MessageResponse.java
    │   │   │       ├── UserResponse.java
    │   │   │       ├── AddressResponse.java
    │   │   │       ├── CategoryResponse.java
    │   │   │       ├── ProductSummaryResponse.java
    │   │   │       ├── ProductDetailResponse.java
    │   │   │       ├── ProductImageResponse.java
    │   │   │       ├── InventoryResponse.java
    │   │   │       ├── CartResponse.java
    │   │   │       ├── CartItemResponse.java
    │   │   │       ├── WishlistResponse.java
    │   │   │       ├── WishlistItemResponse.java
    │   │   │       ├── OrderResponse.java
    │   │   │       ├── OrderSummaryResponse.java
    │   │   │       ├── OrderItemResponse.java
    │   │   │       ├── ReviewResponse.java
    │   │   │       ├── DashboardResponse.java
    │   │   │       ├── SalesReportResponse.java
    │   │   │       ├── ProductReportResponse.java
    │   │   │       ├── AdminUserResponse.java
    │   │   │       ├── PageResponse.java
    │   │   │       └── ErrorResponse.java
    │   │   │
    │   │   ├── mapper/
    │   │   │   ├── UserMapper.java
    │   │   │   ├── AddressMapper.java
    │   │   │   ├── CategoryMapper.java
    │   │   │   ├── ProductMapper.java
    │   │   │   ├── CartMapper.java
    │   │   │   ├── WishlistMapper.java
    │   │   │   ├── OrderMapper.java
    │   │   │   └── ReviewMapper.java
    │   │   │
    │   │   ├── exception/
    │   │   │   ├── GlobalExceptionHandler.java
    │   │   │   ├── ResourceNotFoundException.java
    │   │   │   ├── BadRequestException.java
    │   │   │   ├── UnauthorizedException.java
    │   │   │   ├── DuplicateResourceException.java
    │   │   │   └── InsufficientStockException.java
    │   │   │
    │   │   ├── util/
    │   │   │   ├── TokenGenerator.java
    │   │   │   └── OrderNumberGenerator.java
    │   │   │
    │   │   └── constants/
    │   │       ├── AppConstants.java
    │   │       ├── RoleConstants.java
    │   │       ├── OrderStatus.java
    │   │       └── PaymentStatus.java
    │   │
    │   └── resources/
    │       ├── application.yml
    │       ├── application-dev.yml
    │       ├── application-prod.yml
    │       ├── db/migration/
    │       │   ├── V1__create_initial_schema.sql
    │       │   └── V2__seed_roles_and_categories.sql
    │       └── templates/email/
    │           ├── verification-email.html
    │           └── password-reset-email.html
    │
    └── test/
        └── java/com/ecommerce/
            ├── controller/
            │   ├── AuthControllerTest.java
            │   └── ProductControllerTest.java
            ├── service/
            │   ├── AuthServiceTest.java
            │   ├── CartServiceTest.java
            │   ├── OrderServiceTest.java
            │   └── ProductServiceTest.java
            └── ECommerceApplicationTests.java
```

---

## Frontend (`frontend/`)

```
frontend/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── .env.example
├── .gitignore
├── public/
│   └── favicon.ico
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    │
    ├── api/
    │   ├── axiosInstance.js
    │   └── services/
    │       ├── authService.js
    │       ├── userService.js
    │       ├── addressService.js
    │       ├── categoryService.js
    │       ├── productService.js
    │       ├── cartService.js
    │       ├── wishlistService.js
    │       ├── orderService.js
    │       ├── reviewService.js
    │       └── adminService.js
    │
    ├── components/
    │   ├── common/
    │   │   ├── Button.jsx
    │   │   ├── Input.jsx
    │   │   ├── Modal.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── ErrorAlert.jsx
    │   │   ├── StarRating.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── layout/
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── AdminLayout.jsx
    │   │   └── MainLayout.jsx
    │   │
    │   ├── auth/
    │   │   ├── LoginForm.jsx
    │   │   ├── RegisterForm.jsx
    │   │   ├── ForgotPasswordForm.jsx
    │   │   └── ResetPasswordForm.jsx
    │   │
    │   ├── product/
    │   │   ├── ProductCard.jsx
    │   │   ├── ProductGrid.jsx
    │   │   ├── ProductFilters.jsx
    │   │   ├── ProductDetail.jsx
    │   │   └── ProductSearch.jsx
    │   │
    │   ├── cart/
    │   │   ├── CartItem.jsx
    │   │   ├── CartSummary.jsx
    │   │   └── CartDrawer.jsx
    │   │
    │   ├── order/
    │   │   ├── OrderCard.jsx
    │   │   ├── OrderDetail.jsx
    │   │   └── CheckoutForm.jsx
    │   │
    │   ├── review/
    │   │   ├── ReviewList.jsx
    │   │   └── ReviewForm.jsx
    │   │
    │   └── admin/
    │       ├── DashboardStats.jsx
    │       ├── ProductForm.jsx
    │       ├── CategoryForm.jsx
    │       ├── OrderTable.jsx
    │       ├── UserTable.jsx
    │       └── SalesChart.jsx
    │
    ├── pages/
    │   ├── Home.jsx
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── ForgotPassword.jsx
    │   ├── ResetPassword.jsx
    │   ├── VerifyEmail.jsx
    │   ├── ProductList.jsx
    │   ├── ProductDetailPage.jsx
    │   ├── CategoryPage.jsx
    │   ├── Cart.jsx
    │   ├── Wishlist.jsx
    │   ├── Checkout.jsx
    │   ├── Profile.jsx
    │   ├── Addresses.jsx
    │   ├── Orders.jsx
    │   ├── OrderDetailPage.jsx
    │   ├── NotFound.jsx
    │   └── admin/
    │       ├── Dashboard.jsx
    │       ├── Products.jsx
    │       ├── ProductCreate.jsx
    │       ├── ProductEdit.jsx
    │       ├── Categories.jsx
    │       ├── Orders.jsx
    │       ├── OrderDetail.jsx
    │       ├── Users.jsx
    │       └── Reports.jsx
    │
    ├── hooks/
    │   ├── useAuth.js
    │   ├── useCart.js
    │   ├── useWishlist.js
    │   ├── useProducts.js
    │   └── useDebounce.js
    │
    ├── context/
    │   ├── AuthContext.jsx
    │   └── CartContext.jsx
    │
    ├── routes/
    │   └── AppRoutes.jsx
    │
    └── utils/
        ├── formatCurrency.js
        ├── formatDate.js
        └── validators.js
```

---

## Database (`database/`)

```
database/
├── schema/
│   └── V1__initial_schema.sql        # Reference copy of Flyway migration
└── seeds/
    └── seed_roles_categories.sql     # Reference copy of seed data
```

---

## Documentation (`docs/`)

```
docs/
├── SRS.md                            # Software Requirements Specification
├── database-schema.md                # Complete DDL and constraints
├── erd.md                            # Entity Relationship Diagram
├── api-spec.md                       # REST API documentation
├── folder-structure.md               # This file
├── roadmap.md                        # Project roadmap
├── technology-decisions.md           # Technology rationale
└── deployment.md                     # Deployment guide (Module 1)
```

---

## Docker (`docker/`)

```
docker/
├── Dockerfile.backend
├── Dockerfile.frontend
└── docker-compose.yml
```

---

## File Count Summary

| Area | Files (approx.) |
|---|---|
| Backend Java source | ~120 |
| Backend test | ~10 |
| Backend config/resources | ~10 |
| Frontend source | ~80 |
| Documentation | 8 |
| Database scripts | 2 |
| Docker | 3 |
| Root config | 3 |
| **Total** | **~236** |

---

## Package Naming Conventions

| Layer | Package | Example |
|---|---|---|
| Controllers | `com.ecommerce.controller` | `AuthController` |
| Service interfaces | `com.ecommerce.service` | `AuthService` |
| Service implementations | `com.ecommerce.service.impl` | `AuthServiceImpl` |
| Repositories | `com.ecommerce.repository` | `UserRepository` |
| Entities | `com.ecommerce.entity` | `User` |
| Request DTOs | `com.ecommerce.dto.request` | `LoginRequest` |
| Response DTOs | `com.ecommerce.dto.response` | `AuthResponse` |
| Mappers | `com.ecommerce.mapper` | `UserMapper` |
| Configuration | `com.ecommerce.config` | `SecurityConfig` |
| Security | `com.ecommerce.security` | `JwtTokenProvider` |
| Exceptions | `com.ecommerce.exception` | `ResourceNotFoundException` |
| Utilities | `com.ecommerce.util` | `TokenGenerator` |
| Constants | `com.ecommerce.constants` | `OrderStatus` |

---

## Layer Responsibilities

| Layer | Responsibility | Depends On |
|---|---|---|
| **Controller** | HTTP routing, request validation, response mapping | Service, DTO |
| **Service** | Business logic, transaction management | Repository, Mapper |
| **ServiceImpl** | Service interface implementation | Repository, Mapper, other Services |
| **Repository** | Data access (Spring Data JPA) | Entity |
| **Entity** | Database table mapping (JPA) | Nothing |
| **DTO** | API contract (request/response) | Nothing |
| **Mapper** | Entity ↔ DTO conversion (MapStruct) | Entity, DTO |
| **Config** | Bean definitions, security, CORS, OpenAPI | Framework |
| **Security** | JWT filter, token provider, user details | Config |
| **Exception** | Custom exceptions + global handler | DTO (ErrorResponse) |
