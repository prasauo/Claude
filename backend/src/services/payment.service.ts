import axios from 'axios';
import crypto from 'crypto';
import { PaymentRequest, PaymentResponse } from '../types';

class PaymentService {
  private merchantId: string;
  private posId: string;
  private apiKey: string;
  private crc: string;
  private sandbox: boolean;
  private apiUrl: string;

  constructor() {
    this.merchantId = process.env.P24_MERCHANT_ID || '';
    this.posId = process.env.P24_POS_ID || '';
    this.apiKey = process.env.P24_API_KEY || '';
    this.crc = process.env.P24_CRC || '';
    this.sandbox = process.env.P24_SANDBOX === 'true';
    this.apiUrl = this.sandbox
      ? 'https://sandbox.przelewy24.pl/api/v1'
      : 'https://secure.przelewy24.pl/api/v1';
  }

  /**
   * Create payment transaction
   */
  async createPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const sessionId = this.generateSessionId(request.shipmentId);
      const amount = Math.round(request.amount * 100); // Convert to grosze

      const payload = {
        merchantId: parseInt(this.merchantId),
        posId: parseInt(this.posId),
        sessionId,
        amount,
        currency: request.currency || 'PLN',
        description: request.description,
        email: request.email,
        urlReturn: `${process.env.FRONTEND_URL}/payment/success`,
        urlStatus: `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/payments/callback`,
        sign: this.generateSign(sessionId, amount)
      };

      // TODO: Uncomment when P24 credentials are provided
      // const response = await axios.post(
      //   `${this.apiUrl}/transaction/register`,
      //   payload,
      //   {
      //     auth: {
      //       username: this.posId,
      //       password: this.apiKey
      //     }
      //   }
      // );

      // Mock response for development
      const mockResponse: PaymentResponse = {
        paymentId: `P24_${Date.now()}`,
        redirectUrl: this.sandbox
          ? `https://sandbox.przelewy24.pl/trnRequest/${sessionId}`
          : `https://secure.przelewy24.pl/trnRequest/${sessionId}`,
        status: 'pending'
      };

      return mockResponse;
    } catch (error) {
      console.error('Error creating payment:', error);
      throw new Error('Nie udało się utworzyć płatności');
    }
  }

  /**
   * Verify payment callback
   */
  async verifyPayment(payload: any): Promise<boolean> {
    try {
      // TODO: Implement verification with P24 API
      // const response = await axios.post(
      //   `${this.apiUrl}/transaction/verify`,
      //   payload,
      //   {
      //     auth: {
      //       username: this.posId,
      //       password: this.apiKey
      //     }
      //   }
      // );

      // Mock verification - always returns true in development
      return true;
    } catch (error) {
      console.error('Error verifying payment:', error);
      return false;
    }
  }

  /**
   * Generate unique session ID
   */
  private generateSessionId(shipmentId: number): string {
    return `WP_${shipmentId}_${Date.now()}`;
  }

  /**
   * Generate payment signature
   */
  private generateSign(sessionId: string, amount: number): string {
    const signString = `{"sessionId":"${sessionId}","merchantId":${this.merchantId},"amount":${amount},"currency":"PLN","crc":"${this.crc}"}`;
    return crypto.createHash('sha384').update(signString).digest('hex');
  }
}

export default new PaymentService();
