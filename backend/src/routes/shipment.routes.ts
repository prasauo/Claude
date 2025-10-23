import { Router } from 'express';
import {
  getQuotes,
  createShipment,
  getUserShipments,
  getShipmentByTracking
} from '../controllers/shipment.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.post('/quotes', getQuotes);
router.post('/create', createShipment);
router.get('/track/:trackingNumber', getShipmentByTracking);

// Protected routes
router.get('/my-shipments', authenticateToken, getUserShipments);

export default router;
