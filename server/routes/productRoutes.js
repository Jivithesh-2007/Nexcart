import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getSellerProducts,
  addProductReview,
  getTopRatedProducts,
} from '../controllers/productController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { uploadMultiple } from '../middleware/upload.js';
import { productValidation, reviewValidation, validate } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/top/rated', getTopRatedProducts);
router.get('/:id', getProductById);

// Seller routes
router.get('/seller/my-products', protect, authorize('seller'), getSellerProducts);
router.post(
  '/',
  protect,
  authorize('seller'),
  uploadMultiple,
  productValidation,
  validate,
  createProduct
);
router.put(
  '/:id',
  protect,
  authorize('seller'),
  uploadMultiple,
  productValidation,
  validate,
  updateProduct
);
router.delete('/:id', protect, authorize('seller'), deleteProduct);

// Buyer routes
router.post(
  '/:id/reviews',
  protect,
  authorize('buyer'),
  reviewValidation,
  validate,
  addProductReview
);

export default router;
