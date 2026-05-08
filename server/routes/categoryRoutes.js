import express from 'express';
import Category from '../models/Category.js';
import { catchAsync } from '../middleware/authMiddleware.js';

const router = express.Router();

/**
 * @route   GET /api/categories
 * @desc    Get all active categories (public)
 * @access  Public
 */
router.get(
  '/',
  catchAsync(async (req, res) => {
    const categories = await Category.find({ isActive: true }).sort('name');

    res.status(200).json({
      success: true,
      data: {
        categories,
      },
    });
  })
);

/**
 * @route   GET /api/categories/:id
 * @desc    Get category by ID
 * @access  Public
 */
router.get(
  '/:id',
  catchAsync(async (req, res, next) => {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return next(new AppError('Category not found', 404));
    }

    res.status(200).json({
      success: true,
      data: {
        category,
      },
    });
  })
);

export default router;
