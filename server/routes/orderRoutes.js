import express from 'express';
import {
  createPaymentIntent,
  createOrder,
  getMyOrders,
  getOrderById,
  getSellerOrders,
  updateOrderStatus,
  stripeWebhook,
} from '../controllers/orderController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { orderValidation, validate } from '../middleware/validation.js';

const router = express.Router();

// Stripe webhook (must be before express.json() middleware)
router.post('/webhook', express.raw({ type: 'application/json' }), stripeWebhook);

// Buyer routes
router.post('/create-payment-intent', protect, authorize('buyer'), createPaymentIntent);
router.post('/', protect, authorize('buyer'), orderValidation, validate, createOrder);
router.get('/my', protect, authorize('buyer'), getMyOrders);

// Seller routes
router.get('/seller/my-orders', protect, authorize('seller'), getSellerOrders);
router.put('/:id/status', protect, authorize('seller'), updateOrderStatus);

// Shared routes
router.get('/:id', protect, getOrderById);

export default router;
