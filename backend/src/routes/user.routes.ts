import { Router } from 'express';
import { updateProfile, getUserStats } from '../controllers/user.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// All routes are protected
router.use(authenticateToken);

router.put('/profile', updateProfile);
router.get('/stats', getUserStats);

export default router;
