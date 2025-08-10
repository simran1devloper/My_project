# DroneHub API Reference

**Version**: 1.0.0  
**Base URL**: `http://localhost:4000/graphql`  
**Authentication**: JWT Bearer Token

---

## Table of Contents

1. [Authentication](#authentication)
2. [User Management](#user-management)
3. [Product Catalog](#product-catalog)
4. [Order Management](#order-management)
5. [Payment Processing](#payment-processing)
6. [Error Handling](#error-handling)
7. [Rate Limiting](#rate-limiting)

---

## Authentication

### Register User

Creates a new user account with email verification.

**Mutation**:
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

**Input**:
```typescript
interface RegisterInput {
  email: string;          // Valid email address
  username: string;       // Unique username (3-30 characters)
  password: string;       // Minimum 8 characters
  firstName: string;      // User's first name
  lastName: string;       // User's last name
  phone?: string;         // Optional phone number
}
```

**Response**:
```typescript
interface RegisterResponse {
  accessToken: string;    // JWT access token (7 days)
  refreshToken: string;   // JWT refresh token (30 days)
  user: User;            // User object with profile data
}
```

**Example**:
```javascript
const { data } = await apolloClient.mutate({
  mutation: REGISTER_MUTATION,
  variables: {
    input: {
      email: "john.doe@example.com",
      username: "johndoe",
      password: "securePassword123",
      firstName: "John",
      lastName: "Doe",
      phone: "+1234567890"
    }
  }
});
```

### Login User

Authenticates user credentials and returns access tokens.

**Mutation**:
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

**Input**:
```typescript
interface LoginInput {
  email: string;          // User's email address
  password: string;       // User's password
  rememberMe?: boolean;   // Extend token expiration
}
```

### Refresh Token

Generates new access token using refresh token.

**Mutation**:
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

---

## User Management

### Get Current User

Retrieves the authenticated user's profile information.

**Query**:
```graphql
query GetCurrentUser {
  getCurrentUser {
    id
    email
    username
    firstName
    lastName
    phone
    avatar
    roles
    addresses {
      id
      type
      street
      city
      state
      zipCode
      country
      isDefault
    }
    isEmailVerified
    lastLogin
    createdAt
  }
}
```

**Headers**:
```
Authorization: Bearer <access_token>
```

### Update User Profile

Updates the authenticated user's profile information.

**Mutation**:
```graphql
mutation UpdateProfile($input: UpdateProfileInput!) {
  updateProfile(input: $input) {
    id
    email
    username
    firstName
    lastName
    phone
    avatar
    updatedAt
  }
}
```

**Input**:
```typescript
interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
}
```

### Add User Address

Adds a new shipping or billing address for the user.

**Mutation**:
```graphql
mutation AddAddress($input: AddAddressInput!) {
  addAddress(input: $input) {
    id
    type
    street
    city
    state
    zipCode
    country
    isDefault
    createdAt
  }
}
```

**Input**:
```typescript
interface AddAddressInput {
  type: AddressType;      // SHIPPING | BILLING
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}
```

---

## Product Catalog

### Get Products

Retrieves a paginated list of products with filtering and sorting options.

**Query**:
```graphql
query GetProducts(
  $limit: Int
  $offset: Int
  $categoryId: String
  $search: String
  $sortBy: ProductSortBy
  $sortOrder: SortOrder
  $filters: ProductFilters
) {
  getProducts(
    limit: $limit
    offset: $offset
    categoryId: $categoryId
    search: $search
    sortBy: $sortBy
    sortOrder: $sortOrder
    filters: $filters
  ) {
    products {
      id
      name
      description
      shortDescription
      sku
      price
      comparePrice
      images
      category {
        id
        name
      }
      isActive
      isFeatured
      quantity
      averageRating
      reviewCount
    }
    totalCount
    hasNextPage
    hasPreviousPage
  }
}
```

**Parameters**:
```typescript
interface ProductFilters {
  priceMin?: number;
  priceMax?: number;
  inStock?: boolean;
  featured?: boolean;
  tags?: string[];
}

enum ProductSortBy {
  NAME = "NAME"
  PRICE = "PRICE"
  CREATED_AT = "CREATED_AT"
  RATING = "RATING"
  POPULARITY = "POPULARITY"
}

enum SortOrder {
  ASC = "ASC"
  DESC = "DESC"
}
```

### Get Product by ID

Retrieves detailed information for a specific product.

**Query**:
```graphql
query GetProduct($id: String!) {
  getProduct(id: $id) {
    id
    name
    description
    shortDescription
    sku
    price
    comparePrice
    costPrice
    images
    tags
    weight
    dimensions {
      length
      width
      height
      unit
    }
    category {
      id
      name
      parent {
        id
        name
      }
    }
    seller {
      id
      username
      firstName
      lastName
    }
    variants {
      id
      name
      options {
        name
        value
        priceAdjustment
      }
    }
    reviews {
      id
      rating
      comment
      user {
        username
        firstName
      }
      createdAt
    }
    quantity
    lowStockThreshold
    isActive
    isFeatured
    averageRating
    reviewCount
    metaTitle
    metaDescription
    createdAt
    updatedAt
  }
}
```

### Get Categories

Retrieves the product category hierarchy.

**Query**:
```graphql
query GetCategories {
  getCategories {
    id
    name
    description
    image
    parent {
      id
      name
    }
    children {
      id
      name
      description
      productCount
    }
    productCount
    isActive
    sortOrder
  }
}
```

---

## Order Management

### Create Order

Creates a new order from the user's cart items.

**Mutation**:
```graphql
mutation CreateOrder($input: CreateOrderInput!) {
  createOrder(input: $input) {
    id
    orderNumber
    status
    paymentStatus
    fulfillmentStatus
    subtotal
    taxAmount
    shippingAmount
    totalAmount
    items {
      id
      product {
        id
        name
        sku
        images
      }
      quantity
      price
      totalPrice
    }
    shippingAddress {
      street
      city
      state
      zipCode
      country
    }
    billingAddress {
      street
      city
      state
      zipCode
      country
    }
    createdAt
  }
}
```

**Input**:
```typescript
interface CreateOrderInput {
  items: OrderItemInput[];
  shippingAddressId: string;
  billingAddressId?: string;
  shippingMethod?: string;
  notes?: string;
}

interface OrderItemInput {
  productId: string;
  variantId?: string;
  quantity: number;
}
```

### Get User Orders

Retrieves the authenticated user's order history.

**Query**:
```graphql
query GetUserOrders($limit: Int, $offset: Int, $status: OrderStatus) {
  getUserOrders(limit: $limit, offset: $offset, status: $status) {
    orders {
      id
      orderNumber
      status
      paymentStatus
      fulfillmentStatus
      totalAmount
      itemCount
      createdAt
      shippedAt
      deliveredAt
      trackingNumber
    }
    totalCount
    hasNextPage
  }
}
```

### Get Order Details

Retrieves detailed information for a specific order.

**Query**:
```graphql
query GetOrder($id: String!) {
  getOrder(id: $id) {
    id
    orderNumber
    status
    paymentStatus
    fulfillmentStatus
    subtotal
    taxAmount
    shippingAmount
    discountAmount
    totalAmount
    items {
      id
      product {
        id
        name
        sku
        images
      }
      variant {
        id
        name
      }
      quantity
      price
      totalPrice
    }
    shippingAddress {
      street
      city
      state
      zipCode
      country
    }
    billingAddress {
      street
      city
      state
      zipCode
      country
    }
    paymentMethod
    shippingMethod
    trackingNumber
    createdAt
    shippedAt
    deliveredAt
    payments {
      id
      amount
      status
      method
      transactionId
      createdAt
    }
  }
}
```

---

## Payment Processing

### Create Payment Intent

Creates a Stripe payment intent for order processing.

**Mutation**:
```graphql
mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
  createPaymentIntent(input: $input) {
    clientSecret
    paymentIntentId
  }
}
```

**Input**:
```typescript
interface CreatePaymentIntentInput {
  orderId: string;
  paymentMethodId?: string;
  savePaymentMethod?: boolean;
}
```

### Confirm Payment

Confirms a payment and updates order status.

**Mutation**:
```graphql
mutation ConfirmPayment($input: ConfirmPaymentInput!) {
  confirmPayment(input: $input) {
    success
    orderId
    paymentId
    status
    message
  }
}
```

**Input**:
```typescript
interface ConfirmPaymentInput {
  paymentIntentId: string;
  orderId: string;
}
```

### Get Payment Methods

Retrieves saved payment methods for the authenticated user.

**Query**:
```graphql
query GetPaymentMethods {
  getPaymentMethods {
    id
    type
    last4
    brand
    expiryMonth
    expiryYear
    isDefault
    createdAt
  }
}
```

---

## Error Handling

### Error Response Format

All GraphQL errors follow a standardized format:

```typescript
interface GraphQLError {
  message: string;
  code: string;
  path: string[];
  extensions: {
    code: string;
    timestamp: string;
    details?: any;
  };
}
```

### Common Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| `UNAUTHENTICATED` | User not authenticated | 401 |
| `FORBIDDEN` | Insufficient permissions | 403 |
| `NOT_FOUND` | Resource not found | 404 |
| `VALIDATION_ERROR` | Input validation failed | 400 |
| `DUPLICATE_ERROR` | Resource already exists | 409 |
| `PAYMENT_ERROR` | Payment processing failed | 402 |
| `INTERNAL_ERROR` | Server error | 500 |

### Error Examples

**Validation Error**:
```json
{
  "errors": [
    {
      "message": "Email is required",
      "code": "VALIDATION_ERROR",
      "path": ["register"],
      "extensions": {
        "code": "BAD_USER_INPUT",
        "timestamp": "2024-01-15T10:30:00Z",
        "details": {
          "field": "email",
          "constraint": "required"
        }
      }
    }
  ]
}
```

**Authentication Error**:
```json
{
  "errors": [
    {
      "message": "Access token is invalid or expired",
      "code": "UNAUTHENTICATED",
      "path": ["getCurrentUser"],
      "extensions": {
        "code": "UNAUTHENTICATED",
        "timestamp": "2024-01-15T10:30:00Z"
      }
    }
  ]
}
```

---

## Rate Limiting

### Rate Limit Headers

All API responses include rate limiting headers:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1642248000
```

### Rate Limits by Endpoint

| Endpoint Type | Limit | Window |
|---------------|-------|--------|
| Authentication | 10 requests | 15 minutes |
| Product Queries | 1000 requests | 1 hour |
| Order Operations | 100 requests | 1 hour |
| Payment Operations | 50 requests | 1 hour |
| General Queries | 500 requests | 1 hour |

### Rate Limit Exceeded Response

```json
{
  "errors": [
    {
      "message": "Rate limit exceeded. Try again in 15 minutes.",
      "code": "RATE_LIMIT_EXCEEDED",
      "extensions": {
        "code": "TOO_MANY_REQUESTS",
        "timestamp": "2024-01-15T10:30:00Z",
        "retryAfter": 900
      }
    }
  ]
}
```

---

**API Reference Version**: 1.0.0  
**Last Updated**: December 2024  
**Support**: api-support@dronehub.com

