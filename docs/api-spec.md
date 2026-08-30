# REST API Specification

## E-Commerce Enterprise Platform

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | July 20, 2026 |
| **Base URL** | `/api/v1` |
| **Content-Type** | `application/json` |
| **Authentication** | Bearer JWT (`Authorization: Bearer <token>`) |

---

## Table of Contents

1. [Conventions](#1-conventions)
2. [Authentication APIs](#2-authentication-apis)
3. [User Profile APIs](#3-user-profile-apis)
4. [Address APIs](#4-address-apis)
5. [Category APIs](#5-category-apis)
6. [Product APIs](#6-product-apis)
7. [Cart APIs](#7-cart-apis)
8. [Wishlist APIs](#8-wishlist-apis)
9. [Order APIs](#9-order-apis)
10. [Review APIs](#10-review-apis)
11. [Admin APIs](#11-admin-apis)
12. [Error Responses](#12-error-responses)

---

## 1. Conventions

### 1.1 HTTP Status Codes

| Code | Usage |
|---|---|
| 200 | Success (GET, PUT, PATCH) |
| 201 | Created (POST) |
| 204 | No Content (DELETE) |
| 400 | Validation error / bad request |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Resource not found |
| 409 | Conflict (duplicate email, etc.) |
| 500 | Internal server error |

### 1.2 Pagination (List Endpoints)

**Query Parameters:**

| Param | Type | Default | Description |
|---|---|---|---|
| page | int | 0 | Zero-based page index |
| size | int | 20 | Page size (max 100) |
| sort | string | createdAt,desc | Sort field and direction |

**Response Wrapper:**

```json
{
  "content": [],
  "page": 0,
  "size": 20,
  "totalElements": 150,
  "totalPages": 8,
  "first": true,
  "last": false
}
```

### 1.3 Access Legend

| Symbol | Meaning |
|---|---|
| 🔓 | Public — no authentication required |
| 🔐 | Authenticated — any logged-in user |
| 👤 | Customer role required |
| 🛡️ | Admin role required |

---

## 2. Authentication APIs

Base path: `/api/v1/auth`

### POST `/auth/register` 🔓

Register a new customer account.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass1!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Validation:**
- email: required, valid email, max 255
- password: required, min 8, pattern (upper, lower, digit, special)
- firstName: required, max 100
- lastName: required, max 100

**Response:** `201 Created`
```json
{
  "message": "Registration successful. Please verify your email.",
  "email": "john@example.com"
}
```

**Errors:** 409 (email exists), 400 (validation)

---

### POST `/auth/login` 🔓

Authenticate and receive tokens.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass1!"
}
```

**Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "d290f1ee-6c54-4b01-90e6-d701748f0851",
  "tokenType": "Bearer",
  "expiresIn": 900,
  "user": {
    "id": 1,
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "ROLE_CUSTOMER",
    "emailVerified": true
  }
}
```

**Errors:** 401 (invalid credentials), 403 (unverified/disabled)

---

### POST `/auth/refresh` 🔓

Obtain new access token using refresh token.

**Request Body:**
```json
{
  "refreshToken": "d290f1ee-6c54-4b01-90e6-d701748f0851"
}
```

**Response:** `200 OK`
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "new-refresh-token-uuid",
  "tokenType": "Bearer",
  "expiresIn": 900
}
```

**Errors:** 401 (invalid/expired/revoked token)

---

### POST `/auth/logout` 🔐

Revoke refresh token.

**Request Body:**
```json
{
  "refreshToken": "d290f1ee-6c54-4b01-90e6-d701748f0851"
}
```

**Response:** `200 OK`
```json
{
  "message": "Logged out successfully"
}
```

---

### POST `/auth/forgot-password` 🔓

Send password reset email.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:** `200 OK`
```json
{
  "message": "If the email exists, a reset link has been sent."
}
```

> Always returns 200 to prevent email enumeration.

---

### POST `/auth/reset-password` 🔓

Reset password using token from email.

**Request Body:**
```json
{
  "token": "reset-token-uuid",
  "newPassword": "NewSecurePass1!"
}
```

**Response:** `200 OK`
```json
{
  "message": "Password reset successfully"
}
```

**Errors:** 400 (invalid/expired/used token), 400 (validation)

---

### GET `/auth/verify-email?token={token}` 🔓

Verify email address.

**Query Parameters:**
- token (required): verification token from email

**Response:** `200 OK`
```json
{
  "message": "Email verified successfully"
}
```

**Errors:** 400 (invalid/expired/used token)

---

### POST `/auth/resend-verification` 🔓

Resend verification email.

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response:** `200 OK`
```json
{
  "message": "If the email exists and is unverified, a verification link has been sent."
}
```

---

## 3. User Profile APIs

Base path: `/api/v1/users`

### GET `/users/me` 🔐

Get current user profile.

**Response:** `200 OK`
```json
{
  "id": 1,
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "avatarUrl": "https://cdn.example.com/avatars/1.jpg",
  "dateOfBirth": "1990-05-15",
  "role": "ROLE_CUSTOMER",
  "emailVerified": true,
  "createdAt": "2026-07-01T10:00:00Z"
}
```

---

### PUT `/users/me` 🔐

Update current user profile.

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "+1234567890",
  "avatarUrl": "https://cdn.example.com/avatars/1.jpg",
  "dateOfBirth": "1990-05-15"
}
```

**Response:** `200 OK` — updated profile object

---

### PUT `/users/me/password` 🔐

Change password (requires current password).

**Request Body:**
```json
{
  "currentPassword": "SecurePass1!",
  "newPassword": "NewSecurePass1!"
}
```

**Response:** `200 OK`
```json
{
  "message": "Password changed successfully"
}
```

**Errors:** 400 (wrong current password), 400 (validation)

---

## 4. Address APIs

Base path: `/api/v1/addresses`

### GET `/addresses` 👤

List all addresses for current user.

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "label": "Home",
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA",
    "isDefault": true,
    "createdAt": "2026-07-01T10:00:00Z"
  }
]
```

---

### POST `/addresses` 👤

Add a new address.

**Request Body:**
```json
{
  "label": "Work",
  "street": "456 Office Blvd",
  "city": "New York",
  "state": "NY",
  "postalCode": "10002",
  "country": "USA",
  "isDefault": false
}
```

**Response:** `201 Created` — address object

---

### GET `/addresses/{id}` 👤

Get address by ID (must belong to current user).

**Response:** `200 OK` — address object

**Errors:** 404

---

### PUT `/addresses/{id}` 👤

Update address.

**Request Body:** Same as POST

**Response:** `200 OK` — updated address object

---

### DELETE `/addresses/{id}` 👤

Delete address.

**Response:** `204 No Content`

---

### PATCH `/addresses/{id}/default` 👤

Set address as default.

**Response:** `200 OK` — updated address object with `isDefault: true`

---

## 5. Category APIs

Base path: `/api/v1/categories`

### GET `/categories` 🔓

List all active categories.

**Query Parameters:**
- flat (boolean, default false): return flat list vs tree
- active (boolean, default true)

**Response:** `200 OK`
```json
[
  {
    "id": 1,
    "name": "Electronics",
    "slug": "electronics",
    "description": "Electronic devices",
    "parentId": null,
    "imageUrl": null,
    "active": true,
    "sortOrder": 1,
    "children": [
      {
        "id": 5,
        "name": "Smartphones",
        "slug": "smartphones",
        "parentId": 1,
        "children": []
      }
    ]
  }
]
```

---

### GET `/categories/{id}` 🔓

Get category by ID.

**Response:** `200 OK` — category object

---

### GET `/categories/slug/{slug}` 🔓

Get category by slug.

**Response:** `200 OK` — category object

---

### POST `/categories` 🛡️

Create category.

**Request Body:**
```json
{
  "name": "Electronics",
  "slug": "electronics",
  "description": "Electronic devices and gadgets",
  "parentId": null,
  "imageUrl": null,
  "sortOrder": 1
}
```

**Response:** `201 Created` — category object

---

### PUT `/categories/{id}` 🛡️

Update category.

**Response:** `200 OK` — updated category object

---

### DELETE `/categories/{id}` 🛡️

Deactivate category (soft delete).

**Response:** `200 OK`
```json
{
  "message": "Category deactivated successfully"
}
```

---

## 6. Product APIs

Base path: `/api/v1/products`

### GET `/products` 🔓

List products with search, filter, sort, pagination.

**Query Parameters:**

| Param | Type | Description |
|---|---|---|
| page | int | Page number (default 0) |
| size | int | Page size (default 20, max 100) |
| sort | string | e.g. `price,asc`, `name,desc`, `createdAt,desc` |
| search | string | Search in name and description |
| categoryId | long | Filter by category (includes subcategories) |
| minPrice | decimal | Minimum price |
| maxPrice | decimal | Maximum price |
| active | boolean | Filter by active status (default true for public) |

**Response:** `200 OK` — paginated product list
```json
{
  "content": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "slug": "iphone-15-pro",
      "sku": "IPH15PRO-256",
      "price": 999.99,
      "compareAtPrice": 1099.99,
      "primaryImageUrl": "https://cdn.example.com/products/1/main.jpg",
      "averageRating": 4.5,
      "reviewCount": 128,
      "inStock": true,
      "active": true
    }
  ],
  "page": 0,
  "size": 20,
  "totalElements": 150,
  "totalPages": 8
}
```

---

### GET `/products/{id}` 🔓

Get product detail.

**Response:** `200 OK`
```json
{
  "id": 1,
  "name": "iPhone 15 Pro",
  "slug": "iphone-15-pro",
  "description": "Latest Apple smartphone...",
  "sku": "IPH15PRO-256",
  "price": 999.99,
  "compareAtPrice": 1099.99,
  "weight": 0.22,
  "active": true,
  "categories": [
    { "id": 5, "name": "Smartphones", "slug": "smartphones" }
  ],
  "images": [
    { "id": 1, "url": "...", "altText": "Front view", "isPrimary": true, "sortOrder": 0 }
  ],
  "inventory": {
    "quantity": 50,
    "availableQuantity": 48,
    "lowStockThreshold": 10
  },
  "averageRating": 4.5,
  "reviewCount": 128,
  "createdAt": "2026-07-01T10:00:00Z"
}
```

---

### GET `/products/slug/{slug}` 🔓

Get product by slug.

**Response:** `200 OK` — same as GET by ID

---

### POST `/products` 🛡️

Create product.

**Request Body:**
```json
{
  "name": "iPhone 15 Pro",
  "slug": "iphone-15-pro",
  "description": "Latest Apple smartphone",
  "sku": "IPH15PRO-256",
  "price": 999.99,
  "compareAtPrice": 1099.99,
  "weight": 0.22,
  "categoryIds": [5],
  "initialQuantity": 100,
  "lowStockThreshold": 10
}
```

**Response:** `201 Created` — full product detail

---

### PUT `/products/{id}` 🛡️

Update product.

**Response:** `200 OK` — updated product detail

---

### DELETE `/products/{id}` 🛡️

Deactivate product (soft delete).

**Response:** `200 OK`
```json
{
  "message": "Product deactivated successfully"
}
```

---

### POST `/products/{id}/images` 🛡️

Add product image.

**Request Body:**
```json
{
  "url": "https://cdn.example.com/products/1/image2.jpg",
  "altText": "Side view",
  "sortOrder": 1,
  "isPrimary": false
}
```

**Response:** `201 Created` — image object

---

### DELETE `/products/{id}/images/{imageId}` 🛡️

Remove product image.

**Response:** `204 No Content`

---

### PATCH `/products/{id}/inventory` 🛡️

Update inventory.

**Request Body:**
```json
{
  "quantity": 150,
  "lowStockThreshold": 15
}
```

**Response:** `200 OK`
```json
{
  "productId": 1,
  "quantity": 150,
  "reservedQuantity": 2,
  "availableQuantity": 148,
  "lowStockThreshold": 15
}
```

---

## 7. Cart APIs

Base path: `/api/v1/cart`

### GET `/cart` 👤

Get current user's cart.

**Response:** `200 OK`
```json
{
  "id": 1,
  "items": [
    {
      "productId": 1,
      "productName": "iPhone 15 Pro",
      "productSlug": "iphone-15-pro",
      "productImageUrl": "https://cdn.example.com/products/1/main.jpg",
      "unitPrice": 999.99,
      "quantity": 2,
      "lineTotal": 1999.98,
      "inStock": true,
      "availableQuantity": 48
    }
  ],
  "itemCount": 2,
  "subtotal": 1999.98,
  "updatedAt": "2026-07-20T10:00:00Z"
}
```

---

### POST `/cart/items` 👤

Add item to cart.

**Request Body:**
```json
{
  "productId": 1,
  "quantity": 1
}
```

**Response:** `200 OK` — full cart object

**Errors:** 400 (insufficient stock), 404 (product not found)

---

### PUT `/cart/items/{productId}` 👤

Update item quantity.

**Request Body:**
```json
{
  "quantity": 3
}
```

**Response:** `200 OK` — full cart object

---

### DELETE `/cart/items/{productId}` 👤

Remove item from cart.

**Response:** `200 OK` — updated cart object

---

### DELETE `/cart` 👤

Clear all items from cart.

**Response:** `204 No Content`

---

## 8. Wishlist APIs

Base path: `/api/v1/wishlist`

### GET `/wishlist` 👤

Get current user's wishlist.

**Response:** `200 OK`
```json
{
  "id": 1,
  "items": [
    {
      "productId": 2,
      "productName": "MacBook Pro",
      "productSlug": "macbook-pro",
      "productImageUrl": "https://cdn.example.com/products/2/main.jpg",
      "price": 2499.99,
      "inStock": true,
      "addedAt": "2026-07-15T10:00:00Z"
    }
  ],
  "itemCount": 1
}
```

---

### POST `/wishlist/items/{productId}` 👤

Add product to wishlist.

**Response:** `201 Created` — updated wishlist object

**Errors:** 409 (already in wishlist)

---

### DELETE `/wishlist/items/{productId}` 👤

Remove product from wishlist.

**Response:** `200 OK` — updated wishlist object

---

### DELETE `/wishlist` 👤

Clear wishlist.

**Response:** `204 No Content`

---

## 9. Order APIs

Base path: `/api/v1/orders`

### POST `/orders/checkout` 👤

Place order from cart.

**Request Body:**
```json
{
  "addressId": 1,
  "paymentMethod": "COD",
  "notes": "Leave at front door"
}
```

**Response:** `201 Created`
```json
{
  "id": 1,
  "orderNumber": "ORD-20260720-00001",
  "status": "PENDING",
  "paymentStatus": "PENDING",
  "paymentMethod": "COD",
  "subtotal": 1999.98,
  "taxAmount": 160.00,
  "shippingAmount": 9.99,
  "discountAmount": 0.00,
  "totalAmount": 2169.97,
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "postalCode": "10001",
    "country": "USA"
  },
  "items": [
    {
      "productId": 1,
      "productName": "iPhone 15 Pro",
      "productSku": "IPH15PRO-256",
      "quantity": 2,
      "unitPrice": 999.99,
      "totalPrice": 1999.98
    }
  ],
  "createdAt": "2026-07-20T10:00:00Z"
}
```

**Errors:** 400 (empty cart, insufficient stock), 404 (address not found)

---

### GET `/orders` 👤

List current user's orders (paginated).

**Query Parameters:** page, size, sort, status

**Response:** `200 OK` — paginated order summary list

---

### GET `/orders/{id}` 👤

Get order detail (must belong to current user, or admin).

**Response:** `200 OK` — full order object

---

### PATCH `/orders/{id}/cancel` 👤

Cancel order (only if status is PENDING or CONFIRMED).

**Response:** `200 OK`
```json
{
  "id": 1,
  "orderNumber": "ORD-20260720-00001",
  "status": "CANCELLED",
  "message": "Order cancelled successfully"
}
```

**Errors:** 400 (cannot cancel in current status)

---

## 10. Review APIs

### GET `/products/{productId}/reviews` 🔓

List reviews for a product.

**Query Parameters:** page, size, sort (default: createdAt,desc)

**Response:** `200 OK`
```json
{
  "content": [
    {
      "id": 1,
      "userId": 5,
      "userName": "John D.",
      "rating": 5,
      "title": "Excellent phone",
      "comment": "Best smartphone I've ever used.",
      "verifiedPurchase": true,
      "createdAt": "2026-07-10T10:00:00Z"
    }
  ],
  "page": 0,
  "size": 20,
  "totalElements": 128,
  "totalPages": 7,
  "averageRating": 4.5
}
```

---

### POST `/products/{productId}/reviews` 👤

Submit a review.

**Request Body:**
```json
{
  "rating": 5,
  "title": "Excellent phone",
  "comment": "Best smartphone I've ever used."
}
```

**Response:** `201 Created` — review object

**Errors:** 409 (already reviewed)

---

### PUT `/reviews/{id}` 👤

Update own review.

**Response:** `200 OK` — updated review object

---

### DELETE `/reviews/{id}` 👤

Delete own review.

**Response:** `204 No Content`

---

## 11. Admin APIs

Base path: `/api/v1/admin`

### GET `/admin/dashboard` 🛡️

Dashboard KPIs.

**Response:** `200 OK`
```json
{
  "totalUsers": 1250,
  "totalOrders": 3420,
  "totalRevenue": 458750.00,
  "ordersToday": 45,
  "revenueToday": 12500.00,
  "pendingOrders": 23,
  "lowStockProducts": [
    {
      "productId": 5,
      "productName": "AirPods Pro",
      "sku": "AIRPODS-PRO",
      "quantity": 3,
      "lowStockThreshold": 10
    }
  ],
  "recentOrders": []
}
```

---

### GET `/admin/users` 🛡️

List all users (paginated).

**Query Parameters:** page, size, sort, search (email/name), role, enabled

**Response:** `200 OK` — paginated user list

---

### GET `/admin/users/{id}` 🛡️

Get user detail with order count.

**Response:** `200 OK`
```json
{
  "id": 1,
  "email": "john@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "ROLE_CUSTOMER",
  "emailVerified": true,
  "enabled": true,
  "orderCount": 5,
  "totalSpent": 4999.95,
  "createdAt": "2026-07-01T10:00:00Z"
}
```

---

### PATCH `/admin/users/{id}/status` 🛡️

Enable or disable user account.

**Request Body:**
```json
{
  "enabled": false
}
```

**Response:** `200 OK`
```json
{
  "id": 1,
  "enabled": false,
  "message": "User account disabled"
}
```

---

### GET `/admin/orders` 🛡️

List all orders (paginated).

**Query Parameters:** page, size, sort, status, paymentStatus, userId, dateFrom, dateTo

**Response:** `200 OK` — paginated order list

---

### PATCH `/admin/orders/{id}/status` 🛡️

Update order status.

**Request Body:**
```json
{
  "status": "SHIPPED"
}
```

**Valid transitions:**
- PENDING → CONFIRMED, CANCELLED
- CONFIRMED → SHIPPED, CANCELLED
- SHIPPED → DELIVERED
- DELIVERED → (terminal)
- CANCELLED → (terminal)

**Response:** `200 OK` — updated order object

---

### GET `/admin/reports/sales` 🛡️

Sales report by date range.

**Query Parameters:**
- dateFrom (required): ISO date
- dateTo (required): ISO date
- groupBy (optional): day | week | month (default: day)

**Response:** `200 OK`
```json
{
  "dateFrom": "2026-07-01",
  "dateTo": "2026-07-31",
  "totalOrders": 320,
  "totalRevenue": 125000.00,
  "averageOrderValue": 390.63,
  "dataPoints": [
    { "date": "2026-07-01", "orders": 12, "revenue": 4500.00 },
    { "date": "2026-07-02", "orders": 15, "revenue": 5200.00 }
  ]
}
```

---

### GET `/admin/reports/products` 🛡️

Top-selling products report.

**Query Parameters:**
- dateFrom, dateTo (optional)
- limit (default 10)

**Response:** `200 OK`
```json
{
  "products": [
    {
      "productId": 1,
      "productName": "iPhone 15 Pro",
      "sku": "IPH15PRO-256",
      "unitsSold": 245,
      "revenue": 244997.55
    }
  ]
}
```

---

## 12. Error Responses

All errors follow a consistent format:

```json
{
  "timestamp": "2026-07-20T06:10:00.000Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/v1/auth/register",
  "errors": [
    {
      "field": "email",
      "message": "must be a well-formed email address"
    },
    {
      "field": "password",
      "message": "must contain at least one uppercase letter"
    }
  ]
}
```

### Error Types

| Exception | Status | error field |
|---|---|---|
| MethodArgumentNotValidException | 400 | Bad Request |
| BadRequestException | 400 | Bad Request |
| UnauthorizedException | 401 | Unauthorized |
| AccessDeniedException | 403 | Forbidden |
| ResourceNotFoundException | 404 | Not Found |
| DuplicateResourceException | 409 | Conflict |
| Exception (unhandled) | 500 | Internal Server Error |

---

## API Summary

| Module | Endpoints | Public | Customer | Admin |
|---|---|---|---|---|
| Authentication | 8 | 8 | 0 | 0 |
| User Profile | 3 | 0 | 3 | 3 |
| Addresses | 6 | 0 | 6 | 0 |
| Categories | 6 | 3 | 0 | 3 |
| Products | 9 | 3 | 0 | 6 |
| Cart | 5 | 0 | 5 | 0 |
| Wishlist | 4 | 0 | 4 | 0 |
| Orders | 4 | 0 | 4 | 0 |
| Reviews | 4 | 1 | 3 | 0 |
| Admin | 8 | 0 | 0 | 8 |
| **Total** | **57** | **15** | **25** | **20** |
