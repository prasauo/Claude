import { Request, Response, NextFunction } from 'express';
import { createError } from '../middleware/errorHandler';
import paymentService from '../services/payment.service';
import { updateShipmentAfterPayment } from './shipment.controller';

/**
 * Create payment for shipment
 */
export const createPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { shipmentId, amount, email, description } = req.body;

    if (!shipmentId || !amount || !email) {
      throw createError('Dane płatności są wymagane', 400);
    }

    const paymentResponse = await paymentService.createPayment({
      shipmentId,
      amount,
      currency: 'PLN',
      email,
      description: description || `Opłata za przesyłkę #${shipmentId}`
    });

    res.json({
      success: true,
      data: paymentResponse
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Handle payment callback from Przelewy24
 */
export const handlePaymentCallback = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = req.body;

    // Verify payment with Przelewy24
    const isValid = await paymentService.verifyPayment(payload);

    if (!isValid) {
      throw createError('Płatność nie została zweryfikowana', 400);
    }

    // Extract shipment ID from session ID (format: WP_123_timestamp)
    const sessionId = payload.sessionId;
    const shipmentId = parseInt(sessionId.split('_')[1]);

    // Update shipment status and generate label
    await updateShipmentAfterPayment(shipmentId);

    res.json({
      success: true,
      message: 'Payment processed successfully'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get payment status
 */
export const getPaymentStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { paymentId } = req.params;

    // TODO: Implement payment status check with P24 API

    res.json({
      success: true,
      data: {
        paymentId,
        status: 'completed'
      }
    });
  } catch (error) {
    next(error);
  }
};
