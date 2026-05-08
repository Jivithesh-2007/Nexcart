import express from 'express';
import {
  getAllUsers,
  toggleBanUser,
  getPendingSellers,
  updateSellerStatus,
  getAnalytics,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { uploadSingle } from '../middleware/upload.js';

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect, authorize('admin'));

// User management
router.get('/users', getAllUsers);
router.put('/users/:id/ban', toggleBanUser);

// Seller management
router.get('/sellers/pending', getPendingSellers);
router.put('/sellers/:id/approve', updateSellerStatus);

// Analytics
router.get('/analytics', getAnalytics);

// Category management
router.get('/categories', getCategories);
router.post('/categories', uploadSingle, createCategory);
router.put('/categories/:id', uploadSingle, updateCategory);
router.delete('/categories/:id', deleteCategory);

export default router;
