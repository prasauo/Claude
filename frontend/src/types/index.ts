// User types
export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  company?: string;
}

export interface UserRegistration {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  company?: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Address types
export interface Address {
  name: string;
  company?: string;
  street: string;
  houseNumber: string;
  apartmentNumber?: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  email: string;
}

// Package types
export interface Package {
  weight: number;
  length: number;
  width: number;
  height: number;
  description?: string;
}

// Shipment types
export interface ShipmentQuote {
  courierId: string;
  courierName: string;
  serviceName: string;
  basePrice: number;
  margin: number;
  finalPrice: number;
  deliveryTime: string;
  pickupDate?: string;
}

export interface Shipment {
  id: number;
  trackingNumber: string;
  courierId: string;
  courierName: string;
  serviceName: string;
  sender: Address;
  recipient: Address;
  package: Package;
  basePrice: number;
  margin: number;
  finalPrice: number;
  status: ShipmentStatus;
  paymentStatus: PaymentStatus;
  labelUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export enum ShipmentStatus {
  DRAFT = 'draft',
  PENDING_PAYMENT = 'pending_payment',
  PAID = 'paid',
  LABEL_GENERATED = 'label_generated',
  IN_TRANSIT = 'in_transit',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: {
    message: string;
  };
}

export interface QuoteRequest {
  sender: Address;
  recipient: Address;
  package: Package;
}

export interface CreateShipmentRequest {
  sender: Address;
  recipient: Address;
  package: Package;
  courierId: string;
  courierName: string;
  serviceName: string;
  basePrice: number;
  margin: number;
  finalPrice: number;
  createAccount?: boolean;
  email?: string;
  password?: string;
}
