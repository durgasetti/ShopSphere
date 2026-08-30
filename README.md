# 🛒 ShopSphere

### AI-Powered E-Commerce Platform

ShopSphere is a full-stack e-commerce platform designed to provide a secure, personalized, and scalable online shopping experience.

The project combines a modern React frontend with a Java Spring Boot backend and MySQL database, while integrating AI-oriented capabilities for intelligent shopping assistance and personalized recommendations.

---

## 🚀 Project Overview

ShopSphere is developed as a full-stack software engineering project focusing on:

- 🛍️ E-Commerce functionality
- 🔐 Secure user authentication
- 🤖 AI-powered shopping assistance
- 🎯 Personalized recommendations
- ⚙️ RESTful backend services
- 🗄️ Relational database management
- 📦 Product and order management
- 📈 Scalable application architecture

The system is designed with a clear separation between frontend, backend, database, and supporting documentation.

---

## ✨ Key Features

### 👤 User Management

- User registration and login
- Secure authentication
- Password encryption
- JWT-based authentication
- User profile management
- Address management

### 🛍️ Product Management

- Product browsing
- Product details
- Product categorization
- Product search
- Product management
- Product image handling

### 🛒 Shopping Experience

- Add products to cart
- Update cart quantities
- Remove products from cart
- Product checkout workflow
- Order management
- Personalized shopping experience

### 🤖 AI-Powered Features

ShopSphere is designed to integrate intelligent capabilities into the shopping workflow, including:

- Personalized product recommendations
- Intelligent shopping assistance
- AI-assisted product discovery
- Recommendation-oriented user experiences

AI capabilities are being developed alongside the core e-commerce functionality.

---

## 🔐 Authentication & Security

ShopSphere implements a secure authentication architecture using:

- Spring Security
- JWT authentication
- Bearer token authorization
- Password hashing
- Protected REST endpoints
- Role-based authorization architecture

Sensitive configuration such as database credentials and environment-specific secrets is kept outside the source code using environment variables.

> ⚠️ Never commit passwords, API keys, JWT secrets, or other credentials to the repository.

---

## 🏗️ System Architecture

```mermaid
flowchart LR

    A[React Frontend] --> B[REST API]
    B --> C[Spring Boot Backend]
    C --> D[Spring Security]
    C --> E[Service Layer]
    E --> F[JPA / Hibernate]
    F --> G[(MySQL Database)]

    C --> H[AI Services]
    H --> E