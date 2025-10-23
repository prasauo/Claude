import { Router } from 'express';
import {
  createPayment,
  handlePaymentCallback,
  getPaymentStatus
} from '../controllers/payment.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Public routes
router.post('/create', createPayment);
router.post('/callback', handlePaymentCallback);
router.get('/:paymentId/status', getPaymentStatus);

export default router;
