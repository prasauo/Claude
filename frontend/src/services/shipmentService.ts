import api from './api';
import {
  QuoteRequest,
  ShipmentQuote,
  CreateShipmentRequest,
  Shipment,
  ApiResponse,
} from '../types';

export const shipmentService = {
  /**
   * Get shipping quotes from multiple couriers
   */
  async getQuotes(request: QuoteRequest): Promise<ShipmentQuote[]> {
    const response = await api.post<ApiResponse<ShipmentQuote[]>>('/shipments/quotes', request);
    return response.data.data;
  },

  /**
   * Create new shipment
   */
  async createShipment(request: CreateShipmentRequest): Promise<Shipment> {
    const response = await api.post<ApiResponse<Shipment>>('/shipments/create', request);
    return response.data.data;
  },

  /**
   * Get user's shipments
   */
  async getUserShipments(): Promise<Shipment[]> {
    const response = await api.get<ApiResponse<Shipment[]>>('/shipments/my-shipments');
    return response.data.data;
  },

  /**
   * Track shipment by tracking number
   */
  async trackShipment(trackingNumber: string): Promise<any> {
    const response = await api.get<ApiResponse<any>>(`/shipments/track/${trackingNumber}`);
    return response.data.data;
  },
};

export default shipmentService;
