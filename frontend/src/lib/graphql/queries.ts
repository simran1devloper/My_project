import { gql } from '@apollo/client';

// Authentication Mutations
export const REGISTER_MUTATION = gql`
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
        phone
        avatar
        isEmailVerified
        isActive
        roles
        createdAt
        updatedAt
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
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
        phone
        avatar
        isEmailVerified
        isActive
        roles
        createdAt
        updatedAt
      }
    }
  }
`;

export const REFRESH_TOKEN_MUTATION = gql`
  mutation RefreshToken($input: RefreshTokenInput!) {
    refreshToken(input: $input) {
      accessToken
      refreshToken
      user {
        id
        email
        username
        firstName
        lastName
        phone
        avatar
        isEmailVerified
        isActive
        roles
        createdAt
        updatedAt
      }
    }
  }
`;

export const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;

// Order Mutations
export const CREATE_ORDER_MUTATION = gql`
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
      discountAmount
      totalAmount
      createdAt
      items {
        id
        productId
        variantId
        quantity
        price
        totalPrice
      }
    }
  }
`;

// Payment Mutations
export const CREATE_PAYMENT_INTENT_MUTATION = gql`
  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {
    createPaymentIntent(input: $input) {
      clientSecret
      paymentIntentId
    }
  }
`;

export const CONFIRM_PAYMENT_MUTATION = gql`
  mutation ConfirmPayment($input: ConfirmPaymentInput!) {
    confirmPayment(input: $input) {
      success
      orderId
      status
    }
  }
`;

// Queries
export const HELLO_QUERY = gql`
  query Hello {
    hello
  }
`;

export const GET_ORDER_QUERY = gql`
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
      paymentMethod
      paymentIntentId
      shippingMethod
      trackingNumber
      shippedAt
      deliveredAt
      createdAt
      updatedAt
      items {
        id
        productId
        variantId
        quantity
        price
        totalPrice
      }
    }
  }
`;

export const GET_USER_ORDERS_QUERY = gql`
  query GetUserOrders($limit: Int, $offset: Int) {
    getUserOrders(limit: $limit, offset: $offset) {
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
      createdAt
      items {
        id
        productId
        quantity
        price
        totalPrice
      }
    }
  }
`;

