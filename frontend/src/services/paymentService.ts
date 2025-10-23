import api from './api';
import { ApiResponse } from '../types';

export interface PaymentRequest {
  shipmentId: number;
  amount: number;
  email: string;
  description?: string;
}

export interface PaymentResponse {
  paymentId: string;
  redirectUrl: string;
  status: string;
}

export const paymentService = {
  /**
   * Create payment for shipment
   */
  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    const response = await api.post<ApiResponse<PaymentResponse>>('/payments/create', request);
    return response.data.data;
  },

  /**
   * Get payment status
   */
  async getPaymentStatus(paymentId: string): Promise<any> {
    const response = await api.get<ApiResponse<any>>(`/payments/${paymentId}/status`);
    return response.data.data;
  },
};

export default paymentService;
