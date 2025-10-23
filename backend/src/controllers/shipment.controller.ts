import { Request, Response, NextFunction } from 'express';
import { query } from '../config/database';
import { createError } from '../middleware/errorHandler';
import polkurierService from '../services/polkurier.service';
import emailService from '../services/email.service';
import { ShipmentStatus, PaymentStatus } from '../types';

/**
 * Get shipping quotes from multiple couriers
 */
export const getQuotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { sender, recipient, package: pkg } = req.body;

    // Validate input
    if (!sender || !recipient || !pkg) {
      throw createError('Dane nadawcy, odbiorcy i paczki są wymagane', 400);
    }

    const quotes = await polkurierService.getQuotes({
      sender,
      recipient,
      package: pkg
    });

    res.json({
      success: true,
      data: quotes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new shipment
 */
export const createShipment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      sender,
      recipient,
      package: pkg,
      courierId,
      courierName,
      serviceName,
      basePrice,
      margin,
      finalPrice,
      createAccount,
      email,
      password
    } = req.body;

    // Get userId if authenticated
    const userId = (req as any).userId || null;

    // Validate input
    if (!sender || !recipient || !pkg || !courierId) {
      throw createError('Wszystkie dane przesyłki są wymagane', 400);
    }

    // If createAccount is true and user is not authenticated, create account
    let finalUserId = userId;
    if (createAccount && !userId && email && password) {
      // This would call the registration logic
      // For now, we'll just use null (guest order)
      finalUserId = null;
    }

    // Insert shipment into database
    const result = await query(
      `INSERT INTO shipments (
        user_id, courier_id, courier_name, service_name,
        sender, recipient, package,
        base_price, margin, final_price,
        status, payment_status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *`,
      [
        finalUserId,
        courierId,
        courierName,
        serviceName,
        JSON.stringify(sender),
        JSON.stringify(recipient),
        JSON.stringify(pkg),
        basePrice,
        margin,
        finalPrice,
        ShipmentStatus.PENDING_PAYMENT,
        PaymentStatus.PENDING
      ]
    );

    const shipment = result.rows[0];

    res.status(201).json({
      success: true,
      data: {
        id: shipment.id,
        trackingNumber: shipment.tracking_number,
        courierId: shipment.courier_id,
        courierName: shipment.courier_name,
        serviceName: shipment.service_name,
        sender: shipment.sender,
        recipient: shipment.recipient,
        package: shipment.package,
        basePrice: parseFloat(shipment.base_price),
        margin: parseFloat(shipment.margin),
        finalPrice: parseFloat(shipment.final_price),
        status: shipment.status,
        paymentStatus: shipment.payment_status,
        createdAt: shipment.created_at
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get user's shipments
 */
export const getUserShipments = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).userId;

    const result = await query(
      `SELECT * FROM shipments WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );

    const shipments = result.rows.map(row => ({
      id: row.id,
      trackingNumber: row.tracking_number,
      courierId: row.courier_id,
      courierName: row.courier_name,
      serviceName: row.service_name,
      sender: row.sender,
      recipient: row.recipient,
      package: row.package,
      basePrice: parseFloat(row.base_price),
      margin: parseFloat(row.margin),
      finalPrice: parseFloat(row.final_price),
      status: row.status,
      paymentStatus: row.payment_status,
      labelUrl: row.label_url,
      createdAt: row.created_at
    }));

    res.json({
      success: true,
      data: shipments
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get shipment by tracking number
 */
export const getShipmentByTracking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { trackingNumber } = req.params;

    const result = await query(
      'SELECT * FROM shipments WHERE tracking_number = $1',
      [trackingNumber]
    );

    if (result.rows.length === 0) {
      throw createError('Przesyłka nie znaleziona', 404);
    }

    const row = result.rows[0];
    const shipment = {
      id: row.id,
      trackingNumber: row.tracking_number,
      courierId: row.courier_id,
      courierName: row.courier_name,
      serviceName: row.service_name,
      sender: row.sender,
      recipient: row.recipient,
      package: row.package,
      basePrice: parseFloat(row.base_price),
      margin: parseFloat(row.margin),
      finalPrice: parseFloat(row.final_price),
      status: row.status,
      paymentStatus: row.payment_status,
      labelUrl: row.label_url,
      createdAt: row.created_at
    };

    // Get tracking info from courier
    const trackingInfo = await polkurierService.trackShipment(trackingNumber);

    res.json({
      success: true,
      data: {
        shipment,
        tracking: trackingInfo
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update shipment status after payment
 */
export const updateShipmentAfterPayment = async (shipmentId: number) => {
  try {
    // Update payment status
    await query(
      `UPDATE shipments SET payment_status = $1, status = $2 WHERE id = $3`,
      [PaymentStatus.COMPLETED, ShipmentStatus.PAID, shipmentId]
    );

    // Get shipment data
    const result = await query(
      'SELECT * FROM shipments WHERE id = $1',
      [shipmentId]
    );

    const shipment = result.rows[0];

    // Create shipment in Polkurier and get label
    const polkurierResponse = await polkurierService.createShipment({
      sender: shipment.sender,
      recipient: shipment.recipient,
      package: shipment.package,
      courierId: shipment.courier_id,
      serviceId: shipment.service_name
    });

    // Update shipment with tracking number and label
    await query(
      `UPDATE shipments SET
        tracking_number = $1,
        label_url = $2,
        status = $3
       WHERE id = $4`,
      [
        polkurierResponse.trackingNumber,
        polkurierResponse.labelUrl,
        ShipmentStatus.LABEL_GENERATED,
        shipmentId
      ]
    );

    // Send confirmation email
    const recipientEmail = shipment.recipient.email;
    if (recipientEmail) {
      await emailService.sendPaymentConfirmation(recipientEmail, {
        ...shipment,
        trackingNumber: polkurierResponse.trackingNumber,
        labelUrl: polkurierResponse.labelUrl
      });
    }

    return true;
  } catch (error) {
    console.error('Error updating shipment after payment:', error);
    throw error;
  }
};
