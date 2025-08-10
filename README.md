# DroneHub - Premium Drone E-Commerce Platform

**A comprehensive web application for selling drone tools, parts, and IoT devices**

*Built with MERN Stack, Next.js, Nest.js, GraphQL, and Stripe Payments*

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Features](#features)
4. [Technology Stack](#technology-stack)
5. [Installation & Setup](#installation--setup)
6. [API Documentation](#api-documentation)
7. [Authentication & Authorization](#authentication--authorization)
8. [Payment Integration](#payment-integration)
9. [Database Schema](#database-schema)
10. [Deployment](#deployment)
11. [Testing](#testing)
12. [Contributing](#contributing)
13. [License](#license)

---

## Overview

DroneHub is a modern, full-stack e-commerce platform specifically designed for the drone and IoT device market. The application provides a comprehensive solution for selling professional drone tools, parts, accessories, and IoT devices to both enthusiasts and professionals worldwide.

The platform features a robust authentication system with role-based access control (RBAC), secure payment processing through Stripe, real-time inventory management, and a responsive user interface built with modern web technologies. The application follows microservices architecture principles and implements industry best practices for security, scalability, and maintainability.

### Key Highlights

- **Modern Tech Stack**: Built with Next.js 15, Nest.js, GraphQL, and MongoDB
- **Secure Authentication**: JWT-based authentication with RBAC authorization
- **Payment Processing**: Integrated Stripe payment system with webhook support
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Features**: GraphQL subscriptions for real-time updates
- **Scalable Architecture**: Microservices-ready with Docker support
- **Type Safety**: Full TypeScript implementation across frontend and backend

---

## Architecture

The DroneHub platform follows a modern, scalable architecture pattern that separates concerns and enables independent scaling of different components.

### System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (Next.js)     │◄──►│   (Nest.js)     │◄──►│   (MongoDB)     │
│                 │    │                 │    │                 │
│ - React 18      │    │ - GraphQL API   │    │ - User Data     │
│ - Apollo Client │    │ - REST Webhooks │    │ - Product Data  │
│ - Tailwind CSS  │    │ - JWT Auth      │    │ - Order Data    │
│ - TypeScript    │    │ - RBAC          │    │ - Payment Data  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   CDN/Static    │    │   Payment       │    │   File Storage  │
│   Assets        │    │   (Stripe)      │    │   (Local/Cloud) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Component Architecture

The application is structured into several key components:

**Frontend Components:**
- **Pages**: Next.js app router pages for different routes
- **Components**: Reusable UI components with TypeScript
- **Stores**: Zustand state management for global state
- **Services**: Apollo Client for GraphQL communication
- **Utils**: Helper functions and utilities

**Backend Components:**
- **Modules**: Feature-based modules (Auth, Products, Orders, Payments)
- **Resolvers**: GraphQL resolvers for query and mutation handling
- **Services**: Business logic implementation
- **Guards**: Authentication and authorization guards
- **DTOs**: Data transfer objects for type safety

---



## Features

### Core E-Commerce Features

**Product Management**
- Comprehensive product catalog with categories and subcategories
- Advanced product search and filtering capabilities
- Product variants support (size, color, specifications)
- Inventory tracking with low stock alerts
- Product reviews and ratings system
- Bulk product import/export functionality

**Shopping Experience**
- Intuitive shopping cart with persistent storage
- Wishlist functionality for saved items
- Quick product comparison tools
- Advanced search with filters and sorting
- Mobile-responsive design for all devices
- Guest checkout and registered user checkout

**Order Management**
- Complete order lifecycle management
- Order status tracking with real-time updates
- Order history and reorder functionality
- Invoice generation and download
- Return and refund request handling
- Shipping integration with tracking numbers

### Authentication & Security

**User Authentication**
- JWT-based authentication system
- Secure password hashing with bcrypt
- Email verification for new accounts
- Password reset functionality
- Two-factor authentication support (planned)
- Session management with refresh tokens

**Role-Based Access Control (RBAC)**
- Multi-tier user roles (Customer, Seller, Admin)
- Granular permission system
- Resource-based access control
- Dynamic role assignment
- Audit logging for security events

### Payment & Financial

**Payment Processing**
- Stripe integration for secure payments
- Support for multiple payment methods
- Subscription billing support
- Refund and partial refund processing
- Payment webhook handling
- PCI DSS compliance

**Financial Management**
- Revenue tracking and analytics
- Commission calculation for sellers
- Tax calculation and reporting
- Multi-currency support (planned)
- Payment reconciliation tools

### Administrative Features

**Admin Dashboard**
- Comprehensive analytics and reporting
- User management and role assignment
- Product catalog management
- Order processing and fulfillment
- Payment and refund management
- System configuration and settings

**Seller Portal**
- Seller registration and verification
- Product listing and management
- Order fulfillment tools
- Sales analytics and reporting
- Commission tracking
- Inventory management

### Technical Features

**Performance & Scalability**
- Server-side rendering with Next.js
- GraphQL for efficient data fetching
- Database indexing and optimization
- Caching strategies for improved performance
- CDN integration for static assets
- Horizontal scaling support

**Developer Experience**
- Full TypeScript implementation
- Comprehensive API documentation
- Automated testing suite
- Docker containerization
- CI/CD pipeline ready
- Code quality tools and linting

---

## Technology Stack

### Frontend Technologies

**Core Framework**
- **Next.js 15**: React framework with app router for server-side rendering
- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Type-safe JavaScript for better development experience

**UI & Styling**
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide React**: Beautiful and consistent icon library
- **Radix UI**: Unstyled, accessible UI components
- **Class Variance Authority**: Utility for creating variant-based component APIs

**State Management & Data Fetching**
- **Apollo Client**: Comprehensive GraphQL client with caching
- **Zustand**: Lightweight state management solution
- **React Hook Form**: Performant forms with easy validation
- **Zod**: TypeScript-first schema validation

### Backend Technologies

**Core Framework**
- **Nest.js**: Progressive Node.js framework for scalable server-side applications
- **GraphQL**: Query language and runtime for APIs
- **Apollo Server**: GraphQL server implementation

**Database & ORM**
- **MongoDB**: NoSQL document database for flexible data storage
- **Prisma**: Next-generation ORM with type safety
- **MongoDB Replica Set**: For transaction support and high availability

**Authentication & Security**
- **JWT (JSON Web Tokens)**: Stateless authentication mechanism
- **Passport.js**: Authentication middleware for Node.js
- **bcryptjs**: Password hashing library
- **Class Validator**: Decorator-based validation library

**Payment & External Services**
- **Stripe**: Payment processing platform
- **Nodemailer**: Email sending library
- **Multer**: File upload handling middleware

### Development & Deployment

**Development Tools**
- **ESLint**: Code linting and quality enforcement
- **Prettier**: Code formatting tool
- **Husky**: Git hooks for code quality
- **Jest**: Testing framework for unit and integration tests

**Deployment & Infrastructure**
- **Docker**: Containerization for consistent deployments
- **Docker Compose**: Multi-container application orchestration
- **Nginx**: Reverse proxy and load balancer
- **PM2**: Process manager for Node.js applications

---

## Installation & Setup

### Prerequisites

Before setting up the DroneHub application, ensure you have the following software installed on your system:

- **Node.js** (version 18.0 or higher)
- **npm** (version 8.0 or higher) or **yarn**
- **MongoDB** (version 5.0 or higher)
- **Git** for version control

### Environment Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/drone-ecommerce-app.git
   cd drone-ecommerce-app
   ```

2. **Install Dependencies**
   
   Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
   
   Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

3. **Database Setup**
   
   Start MongoDB service:
   ```bash
   # On Ubuntu/Debian
   sudo systemctl start mongod
   sudo systemctl enable mongod
   
   # On macOS with Homebrew
   brew services start mongodb-community
   ```
   
   Configure MongoDB as a replica set (required for transactions):
   ```bash
   mongosh --eval "rs.initiate()"
   ```

4. **Environment Configuration**
   
   Create environment files for both backend and frontend:
   
   **Backend (.env)**:
   ```env
   # Database
   DATABASE_URL="mongodb://localhost:27017/dronehub"
   
   # JWT Configuration
   JWT_SECRET="your-super-secret-jwt-key-here"
   JWT_EXPIRES_IN="7d"
   JWT_REFRESH_SECRET="your-refresh-secret-here"
   JWT_REFRESH_EXPIRES_IN="30d"
   
   # Stripe Configuration
   STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
   STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"
   
   # Application Configuration
   PORT=4000
   NODE_ENV="development"
   FRONTEND_URL="http://localhost:3000"
   
   # Email Configuration (optional)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT=587
   SMTP_USER="your-email@gmail.com"
   SMTP_PASS="your-app-password"
   ```
   
   **Frontend (.env.local)**:
   ```env
   # Backend API URL
   NEXT_PUBLIC_GRAPHQL_URL=http://localhost:4000/graphql
   NEXT_PUBLIC_API_URL=http://localhost:4000
   
   # Stripe Public Key
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   
   # App Configuration
   NEXT_PUBLIC_APP_NAME=DroneHub
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

5. **Database Migration and Seeding**
   
   Generate Prisma client and seed the database:
   ```bash
   cd backend
   npx prisma generate
   npx prisma db seed
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run start:dev
   ```
   
   The backend server will start on `http://localhost:4000`
   - GraphQL Playground: `http://localhost:4000/graphql`
   - Webhook endpoint: `http://localhost:4000/webhooks/stripe`

2. **Start the Frontend Application**
   ```bash
   cd frontend
   npm run dev
   ```
   
   The frontend application will start on `http://localhost:3000`

3. **Verify Installation**
   
   Open your browser and navigate to `http://localhost:3000`. You should see the DroneHub homepage with the API status indicator showing a successful connection to the backend.

### Development Workflow

**Code Quality and Formatting**
```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

**Testing**
```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

**Database Operations**
```bash
# Reset database
npx prisma db push --force-reset

# View database in Prisma Studio
npx prisma studio
```

---


## API Documentation

### GraphQL API Overview

The DroneHub backend provides a comprehensive GraphQL API that serves as the primary interface for all client applications. The API follows GraphQL best practices and provides type-safe operations for all business logic.

**API Endpoint**: `http://localhost:4000/graphql`
**GraphQL Playground**: `http://localhost:4000/graphql` (development only)

### Authentication Endpoints

**User Registration**
```graphql
mutation Register($input: RegisterInput!) {
  register(input: $input) {
    accessToken
    refreshToken
    user {
      id
      email
      username
      firstName
      lastName
      roles
      isEmailVerified
      createdAt
    }
  }
}
```

**User Login**
```graphql
mutation Login($input: LoginInput!) {
  login(input: $input) {
    accessToken
    refreshToken
    user {
      id
      email
      username
      firstName
      lastName
      roles
      lastLogin
    }
  }
}
```

**Token Refresh**
```graphql
mutation RefreshToken($input: RefreshTokenInput!) {
  refreshToken(input: $input) {
    accessToken
    refreshToken
    user {
      id
      email
      username
    }
  }
}
```

### Order Management Endpoints

**Create Order**
```graphql
mutation CreateOrder($input: CreateOrderInput!) {
  createOrder(input: $input) {
    id
    orderNumber
    status
    paymentStatus
    totalAmount
    items {
      id
      productId
      quantity
      price
      totalPrice
    }
    createdAt
  }
}
```

**Get User Orders**
```graphql
query GetUserOrders($limit: Int, $offset: Int) {
  getUserOrders(limit: $limit, offset: $offset) {
    id
    orderNumber
    status
    paymentStatus
    totalAmount
    createdAt
    items {
      id
      quantity
      price
    }
  }
}
```

### Payment Endpoints

**Create Payment Intent**
```graphql
mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
  createPaymentIntent(input: $input) {
    clientSecret
    paymentIntentId
  }
}
```

**Confirm Payment**
```graphql
mutation ConfirmPayment($input: ConfirmPaymentInput!) {
  confirmPayment(input: $input) {
    success
    orderId
    status
  }
}
```

### REST Webhook Endpoints

**Stripe Webhooks**
- **Endpoint**: `POST /webhooks/stripe`
- **Purpose**: Handle Stripe payment events
- **Authentication**: Stripe signature verification
- **Events Handled**:
  - `payment_intent.succeeded`
  - `payment_intent.payment_failed`
  - `charge.dispute.created`

### Error Handling

The API implements comprehensive error handling with standardized error responses:

```json
{
  "errors": [
    {
      "message": "User not found",
      "code": "USER_NOT_FOUND",
      "path": ["getUser"],
      "extensions": {
        "code": "NOT_FOUND",
        "timestamp": "2024-01-15T10:30:00Z"
      }
    }
  ]
}
```

**Common Error Codes**:
- `UNAUTHENTICATED`: User not authenticated
- `FORBIDDEN`: Insufficient permissions
- `NOT_FOUND`: Resource not found
- `VALIDATION_ERROR`: Input validation failed
- `INTERNAL_ERROR`: Server error

---

## Authentication & Authorization

### JWT Authentication System

The DroneHub platform implements a robust JWT-based authentication system that provides secure, stateless authentication for all client applications.

**Token Structure**:
- **Access Token**: Short-lived token (7 days) for API access
- **Refresh Token**: Long-lived token (30 days) for token renewal
- **Token Storage**: Secure HTTP-only cookies (production) or localStorage (development)

**Authentication Flow**:
1. User submits login credentials
2. Server validates credentials and generates JWT tokens
3. Tokens are returned to client and stored securely
4. Client includes access token in Authorization header for API requests
5. Server validates token and extracts user information
6. When access token expires, client uses refresh token to get new tokens

### Role-Based Access Control (RBAC)

The platform implements a comprehensive RBAC system with the following roles and permissions:

**User Roles**:

| Role | Description | Permissions |
|------|-------------|-------------|
| **CUSTOMER** | Regular customers | View products, place orders, manage profile |
| **SELLER** | Product sellers | Manage own products, view own sales, fulfill orders |
| **ADMIN** | System administrators | Full system access, user management, system configuration |

**Permission Matrix**:

| Resource | Customer | Seller | Admin |
|----------|----------|--------|-------|
| View Products | ✅ | ✅ | ✅ |
| Create Orders | ✅ | ❌ | ✅ |
| Manage Products | ❌ | ✅ (own) | ✅ (all) |
| View Orders | ✅ (own) | ✅ (own sales) | ✅ (all) |
| User Management | ❌ | ❌ | ✅ |
| System Settings | ❌ | ❌ | ✅ |

**Implementation Details**:
- Roles are stored in the user document as an array
- Permissions are checked at the resolver level using guards
- Dynamic permission checking based on resource ownership
- Audit logging for all permission-based actions

### Security Best Practices

**Password Security**:
- Passwords are hashed using bcrypt with salt rounds of 12
- Minimum password requirements enforced
- Password history tracking to prevent reuse
- Account lockout after failed login attempts

**Token Security**:
- JWT tokens are signed with strong secrets
- Token expiration times are configurable
- Refresh token rotation for enhanced security
- Token blacklisting for logout functionality

**API Security**:
- Rate limiting on authentication endpoints
- CORS configuration for cross-origin requests
- Input validation and sanitization
- SQL injection prevention through Prisma ORM

---

## Payment Integration

### Stripe Payment System

The DroneHub platform integrates with Stripe to provide secure, reliable payment processing for all transactions. The implementation follows Stripe's best practices and supports various payment methods.

**Supported Payment Methods**:
- Credit and debit cards (Visa, Mastercard, American Express)
- Digital wallets (Apple Pay, Google Pay)
- Bank transfers and ACH payments
- Buy now, pay later options (Klarna, Afterpay)

**Payment Flow**:
1. Customer adds items to cart and proceeds to checkout
2. Frontend creates payment intent via GraphQL mutation
3. Backend creates Stripe PaymentIntent with order details
4. Frontend displays Stripe Elements for secure payment input
5. Customer submits payment information
6. Stripe processes payment and sends webhook events
7. Backend handles webhook events and updates order status
8. Customer receives confirmation and order tracking information

### Payment Intent Creation

```typescript
// Frontend payment intent creation
const { data } = await createPaymentIntent({
  variables: {
    input: {
      orderId: order.id
    }
  }
});

// Backend payment intent handling
async createPaymentIntent(orderId: string, userId: string) {
  const order = await this.getOrderWithValidation(orderId, userId);
  
  const paymentIntent = await this.stripe.paymentIntents.create({
    amount: Math.round(order.totalAmount * 100), // Convert to cents
    currency: 'usd',
    metadata: {
      orderId: order.id,
      userId: order.userId,
    },
    description: `Payment for Order #${order.orderNumber}`,
  });
  
  return {
    clientSecret: paymentIntent.client_secret,
    paymentIntentId: paymentIntent.id,
  };
}
```

### Webhook Event Handling

The platform implements robust webhook handling to ensure payment events are processed reliably:

**Webhook Security**:
- Stripe signature verification for all webhook events
- Idempotency handling to prevent duplicate processing
- Event logging for audit and debugging purposes
- Automatic retry mechanism for failed webhook processing

**Supported Webhook Events**:
- `payment_intent.succeeded`: Payment completed successfully
- `payment_intent.payment_failed`: Payment failed or declined
- `charge.dispute.created`: Customer initiated a chargeback
- `invoice.payment_succeeded`: Subscription payment completed

**Event Processing Example**:
```typescript
async handleWebhook(signature: string, payload: Buffer) {
  const event = this.stripe.webhooks.constructEvent(
    payload, 
    signature, 
    this.webhookSecret
  );
  
  // Check for duplicate events
  const existingEvent = await this.findWebhookEvent(event.id);
  if (existingEvent) {
    return { processed: true, message: 'Event already processed' };
  }
  
  // Store event for audit
  await this.storeWebhookEvent(event);
  
  // Process event based on type
  switch (event.type) {
    case 'payment_intent.succeeded':
      await this.handlePaymentSucceeded(event.data.object);
      break;
    case 'payment_intent.payment_failed':
      await this.handlePaymentFailed(event.data.object);
      break;
  }
  
  return { processed: true, eventType: event.type };
}
```

### Refund Processing

The platform supports both full and partial refunds through the admin interface:

```typescript
async processRefund(orderId: string, amount?: number) {
  const order = await this.getOrderById(orderId);
  
  const refund = await this.stripe.refunds.create({
    payment_intent: order.paymentIntentId,
    amount: amount ? Math.round(amount * 100) : undefined,
  });
  
  // Update order status
  const refundAmount = refund.amount / 100;
  const isFullRefund = refundAmount >= order.totalAmount;
  
  await this.updateOrderStatus(orderId, {
    paymentStatus: isFullRefund ? 'REFUNDED' : 'PARTIALLY_REFUNDED',
    status: isFullRefund ? 'REFUNDED' : order.status,
  });
  
  return {
    refundId: refund.id,
    amount: refundAmount,
    status: refund.status,
  };
}
```

---


## Database Schema

### MongoDB Collections Overview

The DroneHub platform uses MongoDB as its primary database, leveraging Prisma as the ORM for type-safe database operations. The database is designed to support high-performance e-commerce operations with proper indexing and relationships.

**Core Collections**:
- **users**: User accounts and authentication data
- **roles**: System roles and permissions
- **products**: Product catalog and inventory
- **categories**: Product categorization hierarchy
- **orders**: Order management and tracking
- **payments**: Payment transactions and history
- **addresses**: User shipping and billing addresses
- **reviews**: Product reviews and ratings
- **webhookEvents**: Webhook event logging

### User Management Schema

```typescript
model User {
  id                String    @id @default(auto()) @map("_id") @db.ObjectId
  email             String    @unique
  username          String    @unique
  password          String
  firstName         String
  lastName          String
  phone             String?
  avatar            String?
  isEmailVerified   Boolean   @default(false)
  isActive          Boolean   @default(true)
  lastLogin         DateTime?
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  
  // Relationships
  roleIds           String[]  @db.ObjectId
  roles             Role[]    @relation(fields: [roleIds], references: [id])
  addresses         Address[]
  orders            Order[]
  reviews           Review[]
  
  @@map("users")
}

model Role {
  id          String   @id @default(auto()) @map("_id") @db.ObjectId
  name        String   @unique
  description String?
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relationships
  userIds     String[] @db.ObjectId
  users       User[]   @relation(fields: [userIds], references: [id])
  
  @@map("roles")
}
```

### Product Catalog Schema

```typescript
model Product {
  id                String             @id @default(auto()) @map("_id") @db.ObjectId
  name              String
  description       String
  shortDescription  String?
  sku               String             @unique
  price             Float
  comparePrice      Float?
  costPrice         Float?
  trackQuantity     Boolean            @default(true)
  quantity          Int                @default(0)
  lowStockThreshold Int                @default(10)
  weight            Float?
  dimensions        ProductDimensions?
  images            String[]
  tags              String[]
  isActive          Boolean            @default(true)
  isFeatured        Boolean            @default(false)
  metaTitle         String?
  metaDescription   String?
  categoryId        String             @db.ObjectId
  sellerId          String             @db.ObjectId
  createdAt         DateTime           @default(now())
  updatedAt         DateTime           @updatedAt
  
  // Relationships
  category          Category           @relation(fields: [categoryId], references: [id])
  seller            User               @relation(fields: [sellerId], references: [id])
  variants          ProductVariant[]
  orderItems        OrderItem[]
  reviews           Review[]
  
  @@map("products")
}

model Category {
  id          String     @id @default(auto()) @map("_id") @db.ObjectId
  name        String
  description String?
  image       String?
  parentId    String?    @db.ObjectId
  parent      Category?  @relation("CategoryHierarchy", fields: [parentId], references: [id], onDelete: NoAction, onUpdate: NoAction)
  children    Category[] @relation("CategoryHierarchy")
  products    Product[]
  isActive    Boolean    @default(true)
  sortOrder   Int        @default(0)
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
  
  @@map("categories")
}
```

### Order Management Schema

```typescript
model Order {
  id                  String            @id @default(auto()) @map("_id") @db.ObjectId
  orderNumber         String            @unique
  userId              String            @db.ObjectId
  status              OrderStatus       @default(PENDING)
  paymentStatus       PaymentStatus     @default(PENDING)
  fulfillmentStatus   FulfillmentStatus @default(UNFULFILLED)
  subtotal            Float
  taxAmount           Float
  shippingAmount      Float
  discountAmount      Float             @default(0)
  totalAmount         Float
  shippingAddressId   String?           @db.ObjectId
  billingAddressId    String?           @db.ObjectId
  paymentMethod       String?
  paymentIntentId     String?
  shippingMethod      String?
  trackingNumber      String?
  shippedAt           DateTime?
  deliveredAt         DateTime?
  createdAt           DateTime          @default(now())
  updatedAt           DateTime          @updatedAt
  
  // Relationships
  user                User              @relation(fields: [userId], references: [id])
  items               OrderItem[]
  payments            Payment[]
  shippingAddress     Address?          @relation("OrderShippingAddress", fields: [shippingAddressId], references: [id])
  billingAddress      Address?          @relation("OrderBillingAddress", fields: [billingAddressId], references: [id])
  
  @@map("orders")
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  REFUNDED
}

enum PaymentStatus {
  PENDING
  PAID
  FAILED
  REFUNDED
  PARTIALLY_REFUNDED
}
```

### Database Indexing Strategy

**Performance Indexes**:
```javascript
// User collection indexes
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "username": 1 }, { unique: true })
db.users.createIndex({ "isActive": 1, "createdAt": -1 })

// Product collection indexes
db.products.createIndex({ "sku": 1 }, { unique: true })
db.products.createIndex({ "categoryId": 1, "isActive": 1 })
db.products.createIndex({ "isActive": 1, "isFeatured": 1 })
db.products.createIndex({ "name": "text", "description": "text" })

// Order collection indexes
db.orders.createIndex({ "orderNumber": 1 }, { unique: true })
db.orders.createIndex({ "userId": 1, "createdAt": -1 })
db.orders.createIndex({ "status": 1, "paymentStatus": 1 })
db.orders.createIndex({ "paymentIntentId": 1 })
```

---

## Deployment

### Production Deployment Guide

The DroneHub platform is designed for scalable deployment across various environments. This section provides comprehensive deployment instructions for different scenarios.

### Docker Deployment

**Prerequisites**:
- Docker Engine 20.0+
- Docker Compose 2.0+
- 4GB+ RAM
- 20GB+ storage

**1. Create Docker Compose Configuration**

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0
    container_name: dronehub-mongodb
    restart: unless-stopped
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_ROOT_PASSWORD}
      MONGO_INITDB_DATABASE: dronehub
    volumes:
      - mongodb_data:/data/db
      - ./mongo-init.js:/docker-entrypoint-initdb.d/mongo-init.js:ro
    ports:
      - "27017:27017"
    command: mongod --replSet rs0
    networks:
      - dronehub-network

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    container_name: dronehub-backend
    restart: unless-stopped
    environment:
      NODE_ENV: production
      DATABASE_URL: mongodb://admin:${MONGO_ROOT_PASSWORD}@mongodb:27017/dronehub?authSource=admin
      JWT_SECRET: ${JWT_SECRET}
      STRIPE_SECRET_KEY: ${STRIPE_SECRET_KEY}
      STRIPE_WEBHOOK_SECRET: ${STRIPE_WEBHOOK_SECRET}
    ports:
      - "4000:4000"
    depends_on:
      - mongodb
    networks:
      - dronehub-network

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    container_name: dronehub-frontend
    restart: unless-stopped
    environment:
      NEXT_PUBLIC_GRAPHQL_URL: https://api.yourdomain.com/graphql
      NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ${STRIPE_PUBLISHABLE_KEY}
    ports:
      - "3000:3000"
    depends_on:
      - backend
    networks:
      - dronehub-network

  nginx:
    image: nginx:alpine
    container_name: dronehub-nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - frontend
      - backend
    networks:
      - dronehub-network

volumes:
  mongodb_data:

networks:
  dronehub-network:
    driver: bridge
```

**2. Create Production Dockerfiles**

Backend Dockerfile:
```dockerfile
# backend/Dockerfile.prod
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:18-alpine AS production

WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma

EXPOSE 4000

CMD ["npm", "run", "start:prod"]
```

Frontend Dockerfile:
```dockerfile
# frontend/Dockerfile.prod
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine AS production

WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
```

**3. Deploy with Docker Compose**

```bash
# Create environment file
cp .env.example .env.prod

# Edit environment variables
nano .env.prod

# Deploy the application
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d

# Initialize MongoDB replica set
docker exec dronehub-mongodb mongosh --eval "rs.initiate()"

# Seed the database
docker exec dronehub-backend npm run db:seed
```

### Cloud Deployment (AWS)

**Architecture Overview**:
- **Frontend**: AWS CloudFront + S3 for static hosting
- **Backend**: AWS ECS with Application Load Balancer
- **Database**: AWS DocumentDB (MongoDB-compatible)
- **Storage**: AWS S3 for file uploads
- **CDN**: AWS CloudFront for global content delivery

**Deployment Steps**:

1. **Infrastructure Setup**
   ```bash
   # Install AWS CLI and configure credentials
   aws configure
   
   # Create VPC and networking
   aws cloudformation create-stack \
     --stack-name dronehub-infrastructure \
     --template-body file://infrastructure.yml
   ```

2. **Database Setup**
   ```bash
   # Create DocumentDB cluster
   aws docdb create-db-cluster \
     --db-cluster-identifier dronehub-cluster \
     --engine docdb \
     --master-username admin \
     --master-user-password ${DB_PASSWORD}
   ```

3. **Backend Deployment**
   ```bash
   # Build and push Docker image to ECR
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin ${ECR_URI}
   docker build -t dronehub-backend ./backend
   docker tag dronehub-backend:latest ${ECR_URI}/dronehub-backend:latest
   docker push ${ECR_URI}/dronehub-backend:latest
   
   # Deploy to ECS
   aws ecs update-service \
     --cluster dronehub-cluster \
     --service dronehub-backend \
     --force-new-deployment
   ```

4. **Frontend Deployment**
   ```bash
   # Build and deploy to S3
   npm run build
   aws s3 sync ./out s3://dronehub-frontend-bucket
   
   # Invalidate CloudFront cache
   aws cloudfront create-invalidation \
     --distribution-id ${CLOUDFRONT_DISTRIBUTION_ID} \
     --paths "/*"
   ```

### Environment Variables for Production

```env
# Production Environment Variables
NODE_ENV=production

# Database
DATABASE_URL=mongodb://username:password@cluster.docdb.amazonaws.com:27017/dronehub?ssl=true&replicaSet=rs0&readPreference=secondaryPreferred&retryWrites=false

# JWT Configuration
JWT_SECRET=your-production-jwt-secret-256-bit-key
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=your-production-refresh-secret-256-bit-key
JWT_REFRESH_EXPIRES_IN=7d

# Stripe Configuration
STRIPE_SECRET_KEY=sk_live_your_live_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_live_webhook_secret

# Application Configuration
PORT=4000
FRONTEND_URL=https://yourdomain.com
API_URL=https://api.yourdomain.com

# Email Configuration
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=your_sendgrid_api_key

# File Storage
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=dronehub-uploads

# Monitoring
SENTRY_DSN=your_sentry_dsn
LOG_LEVEL=info
```

---

## Testing

### Testing Strategy

The DroneHub platform implements a comprehensive testing strategy that includes unit tests, integration tests, and end-to-end tests to ensure code quality and reliability.

**Testing Pyramid**:
- **Unit Tests (70%)**: Test individual functions and components
- **Integration Tests (20%)**: Test API endpoints and database operations
- **End-to-End Tests (10%)**: Test complete user workflows

### Backend Testing

**Unit Tests with Jest**:
```typescript
// Example: Authentication service unit test
describe('AuthService', () => {
  let authService: AuthService;
  let databaseService: DatabaseService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: DatabaseService,
          useValue: {
            user: {
              findUnique: jest.fn(),
              create: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
    databaseService = module.get<DatabaseService>(DatabaseService);
  });

  describe('register', () => {
    it('should create a new user with hashed password', async () => {
      const registerInput = {
        email: 'test@example.com',
        username: 'testuser',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
      };

      const mockUser = {
        id: '1',
        ...registerInput,
        password: 'hashedPassword',
        isEmailVerified: false,
        isActive: true,
        roles: ['CUSTOMER'],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(databaseService.user, 'create').mockResolvedValue(mockUser);

      const result = await authService.register(registerInput);

      expect(result.user.email).toBe(registerInput.email);
      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
    });
  });
});
```

**Integration Tests**:
```typescript
// Example: GraphQL resolver integration test
describe('AuthResolver (Integration)', () => {
  let app: INestApplication;
  let databaseService: DatabaseService;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    databaseService = moduleFixture.get<DatabaseService>(DatabaseService);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('register mutation', () => {
    it('should register a new user', async () => {
      const mutation = `
        mutation {
          register(input: {
            email: "integration@test.com"
            username: "integrationtest"
            password: "password123"
            firstName: "Integration"
            lastName: "Test"
          }) {
            accessToken
            user {
              id
              email
              username
            }
          }
        }
      `;

      const response = await request(app.getHttpServer())
        .post('/graphql')
        .send({ query: mutation })
        .expect(200);

      expect(response.body.data.register.user.email).toBe('integration@test.com');
      expect(response.body.data.register.accessToken).toBeDefined();
    });
  });
});
```

### Frontend Testing

**Component Testing with React Testing Library**:
```typescript
// Example: Header component test
import { render, screen, fireEvent } from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import { Header } from '@/components/layout/header';

const mocks = [
  {
    request: {
      query: GET_USER_QUERY,
    },
    result: {
      data: {
        getUser: {
          id: '1',
          email: 'test@example.com',
          firstName: 'Test',
          lastName: 'User',
        },
      },
    },
  },
];

describe('Header Component', () => {
  it('should render navigation links', () => {
    render(
      <MockedProvider mocks={mocks}>
        <Header />
      </MockedProvider>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Drones')).toBeInTheDocument();
    expect(screen.getByText('Parts')).toBeInTheDocument();
  });

  it('should toggle mobile menu', () => {
    render(
      <MockedProvider mocks={mocks}>
        <Header />
      </MockedProvider>
    );

    const menuButton = screen.getByRole('button', { name: /menu/i });
    fireEvent.click(menuButton);

    expect(screen.getByText('Sign in')).toBeVisible();
  });
});
```

**End-to-End Testing with Playwright**:
```typescript
// Example: E2E test for user registration flow
import { test, expect } from '@playwright/test';

test.describe('User Registration Flow', () => {
  test('should allow user to register and login', async ({ page }) => {
    // Navigate to registration page
    await page.goto('/auth/register');

    // Fill registration form
    await page.fill('[data-testid="email-input"]', 'e2e@test.com');
    await page.fill('[data-testid="username-input"]', 'e2etest');
    await page.fill('[data-testid="password-input"]', 'password123');
    await page.fill('[data-testid="confirm-password-input"]', 'password123');
    await page.fill('[data-testid="first-name-input"]', 'E2E');
    await page.fill('[data-testid="last-name-input"]', 'Test');

    // Submit form
    await page.click('[data-testid="register-button"]');

    // Verify successful registration
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('[data-testid="welcome-message"]')).toContainText('Welcome, E2E');
  });
});
```

### Running Tests

**Backend Tests**:
```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm run test auth.service.spec.ts

# Run integration tests
npm run test:e2e
```

**Frontend Tests**:
```bash
# Run component tests
npm run test

# Run E2E tests
npm run test:e2e

# Run tests with coverage
npm run test:coverage

# Run tests in CI mode
npm run test:ci
```

### Test Coverage Requirements

The project maintains high test coverage standards:
- **Minimum Coverage**: 80% overall
- **Critical Paths**: 95% coverage (authentication, payments, orders)
- **New Features**: 90% coverage required
- **Bug Fixes**: Must include regression tests

---

## Contributing

We welcome contributions to the DroneHub platform! Please follow these guidelines to ensure a smooth contribution process.

### Development Setup

1. Fork the repository and clone your fork
2. Create a new branch for your feature or bug fix
3. Follow the installation instructions in this README
4. Make your changes and add tests
5. Ensure all tests pass and code meets quality standards
6. Submit a pull request with a clear description

### Code Style and Standards

- **TypeScript**: Use strict TypeScript configuration
- **ESLint**: Follow the project's ESLint configuration
- **Prettier**: Use Prettier for code formatting
- **Naming**: Use descriptive names for variables, functions, and components
- **Comments**: Add JSDoc comments for public APIs

### Pull Request Process

1. Update documentation for any new features
2. Add or update tests for your changes
3. Ensure CI/CD pipeline passes
4. Request review from maintainers
5. Address feedback and make necessary changes

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Support and Contact

For support, questions, or contributions:

- **Email**: support@dronehub.com
- **Documentation**: [docs.dronehub.com](https://docs.dronehub.com)
- **Issues**: [GitHub Issues](https://github.com/your-username/drone-ecommerce-app/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/drone-ecommerce-app/discussions)

---

**Built with ❤️ by the DroneHub Team**

*Last updated: December 2024*

