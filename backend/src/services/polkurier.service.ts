import axios from 'axios';
import {
  PolkurierQuoteRequest,
  PolkurierQuoteResponse,
  PolkurierCreateShipmentRequest,
  PolkurierCreateShipmentResponse,
  ShipmentQuote
} from '../types';

class PolkurierService {
  private apiUrl: string;
  private apiToken: string;
  private marginPercentage: number;

  constructor() {
    this.apiUrl = process.env.POLKURIER_API_URL || 'https://api.polkurier.pl';
    this.apiToken = process.env.POLKURIER_API_TOKEN || 'mock_token';
    this.marginPercentage = parseFloat(process.env.MARGIN_PERCENTAGE || '20');
  }

  /**
   * Get shipping quotes from multiple couriers
   * Currently using mocked data - will be replaced with real API calls
   */
  async getQuotes(request: PolkurierQuoteRequest): Promise<ShipmentQuote[]> {
    try {
      // TODO: Replace with real API call when API key is provided
      // const response = await axios.post(`${this.apiUrl}/quotes`, request, {
      //   headers: {
      //     'Authorization': `Bearer ${this.apiToken}`,
      //     'Content-Type': 'application/json'
      //   }
      // });

      // Mock data for development
      const mockQuotes = this.generateMockQuotes(request);

      // Add margin to each quote
      return mockQuotes.map(quote => ({
        ...quote,
        margin: this.calculateMargin(quote.basePrice),
        finalPrice: this.calculateFinalPrice(quote.basePrice)
      }));
    } catch (error) {
      console.error('Error fetching quotes from Polkurier:', error);
      throw new Error('Nie udało się pobrać wyceny przesyłki');
    }
  }

  /**
   * Create shipment and get label
   */
  async createShipment(request: PolkurierCreateShipmentRequest): Promise<PolkurierCreateShipmentResponse> {
    try {
      // TODO: Replace with real API call when API key is provided
      // const response = await axios.post(`${this.apiUrl}/shipments`, request, {
      //   headers: {
      //     'Authorization': `Bearer ${this.apiToken}`,
      //     'Content-Type': 'application/json'
      //   }
      // });

      // Mock response for development
      const mockResponse: PolkurierCreateShipmentResponse = {
        trackingNumber: this.generateMockTrackingNumber(),
        labelUrl: `https://mock-labels.polkurier.pl/${Date.now()}.pdf`,
        courierId: request.courierId
      };

      return mockResponse;
    } catch (error) {
      console.error('Error creating shipment in Polkurier:', error);
      throw new Error('Nie udało się utworzyć przesyłki');
    }
  }

  /**
   * Track shipment status
   */
  async trackShipment(trackingNumber: string): Promise<any> {
    try {
      // TODO: Replace with real API call
      // const response = await axios.get(`${this.apiUrl}/track/${trackingNumber}`, {
      //   headers: {
      //     'Authorization': `Bearer ${this.apiToken}`
      //   }
      // });

      // Mock tracking data
      return {
        trackingNumber,
        status: 'in_transit',
        events: [
          {
            timestamp: new Date(),
            status: 'Przesyłka w transporcie',
            location: 'Warszawa'
          }
        ]
      };
    } catch (error) {
      console.error('Error tracking shipment:', error);
      throw new Error('Nie udało się śledzić przesyłki');
    }
  }

  /**
   * Calculate margin amount
   */
  private calculateMargin(basePrice: number): number {
    return parseFloat((basePrice * (this.marginPercentage / 100)).toFixed(2));
  }

  /**
   * Calculate final price with margin
   */
  private calculateFinalPrice(basePrice: number): number {
    return parseFloat((basePrice + this.calculateMargin(basePrice)).toFixed(2));
  }

  /**
   * Generate mock quotes for development
   * Based on typical Polish courier companies
   */
  private generateMockQuotes(request: PolkurierQuoteRequest): ShipmentQuote[] {
    const weight = request.package.weight;
    const basePrice = this.calculateBasePriceByWeight(weight);

    return [
      {
        courierId: 'dpd',
        courierName: 'DPD',
        serviceName: 'DPD Classic',
        basePrice: basePrice,
        margin: 0,
        finalPrice: 0,
        deliveryTime: '1-2 dni robocze'
      },
      {
        courierId: 'inpost',
        courierName: 'InPost',
        serviceName: 'InPost Kurier',
        basePrice: basePrice - 2,
        margin: 0,
        finalPrice: 0,
        deliveryTime: '1-2 dni robocze'
      },
      {
        courierId: 'ups',
        courierName: 'UPS',
        serviceName: 'UPS Standard',
        basePrice: basePrice + 3,
        margin: 0,
        finalPrice: 0,
        deliveryTime: '1-3 dni robocze'
      },
      {
        courierId: 'dhl',
        courierName: 'DHL',
        serviceName: 'DHL Express',
        basePrice: basePrice + 5,
        margin: 0,
        finalPrice: 0,
        deliveryTime: '1 dzień roboczy'
      },
      {
        courierId: 'gls',
        courierName: 'GLS',
        serviceName: 'GLS Standard',
        basePrice: basePrice - 1,
        margin: 0,
        finalPrice: 0,
        deliveryTime: '2-3 dni robocze'
      }
    ];
  }

  /**
   * Calculate base price based on weight
   */
  private calculateBasePriceByWeight(weight: number): number {
    if (weight <= 1) return 12.99;
    if (weight <= 5) return 15.99;
    if (weight <= 10) return 19.99;
    if (weight <= 20) return 24.99;
    if (weight <= 30) return 29.99;
    return 34.99;
  }

  /**
   * Generate mock tracking number
   */
  private generateMockTrackingNumber(): string {
    const prefix = 'WP';
    const random = Math.floor(Math.random() * 1000000000);
    return `${prefix}${random.toString().padStart(12, '0')}`;
  }
}

export default new PolkurierService();
