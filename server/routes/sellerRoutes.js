import express from 'express';
import { getSellerDashboard } from '../controllers/sellerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// All seller routes require authentication and seller role
router.use(protect, authorize('seller'));

router.get('/dashboard', getSellerDashboard);

export default router;
