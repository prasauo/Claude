// User types
export interface User {
  id: number;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  company?: string;
  createdAt: Date;
  updatedAt: Date;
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

// Shipment types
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

export interface Package {
  weight: number;
  length: number;
  width: number;
  height: number;
  description?: string;
}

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
  userId?: number;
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
  createdAt: Date;
  updatedAt: Date;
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

// Polkurier API types
export interface PolkurierQuoteRequest {
  sender: Address;
  recipient: Address;
  package: Package;
}

export interface PolkurierQuoteResponse {
  quotes: ShipmentQuote[];
}

export interface PolkurierCreateShipmentRequest {
  sender: Address;
  recipient: Address;
  package: Package;
  courierId: string;
  serviceId: string;
}

export interface PolkurierCreateShipmentResponse {
  trackingNumber: string;
  labelUrl: string;
  courierId: string;
}

// Payment types
export interface PaymentRequest {
  shipmentId: number;
  amount: number;
  currency: string;
  email: string;
  description: string;
}

export interface PaymentResponse {
  paymentId: string;
  redirectUrl: string;
  status: string;
}
