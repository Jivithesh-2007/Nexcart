import User from '../models/User.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { AppError } from '../middleware/errorHandler.js';
import { catchAsync } from '../middleware/authMiddleware.js';
import {
  sendSellerApprovalEmail,
  sendSellerRejectionEmail,
} from '../utils/sendEmail.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import { bufferToDataURI } from '../middleware/upload.js';

/**
 * @route   GET /api/admin/users
 * @desc    Get all users with optional role filter
 * @access  Private (Admin)
 */
export const getAllUsers = catchAsync(async (req, res, next) => {
  const { role } = req.query;

  const filter = {};
  if (role) {
    filter.role = role;
  }

  const users = await User.find(filter).select('-password -refreshToken').sort('-createdAt');

  res.status(200).json({
    success: true,
    data: {
      users,
      total: users.length,
    },
  });
});

/**
 * @route   PUT /api/admin/users/:id/ban
 * @desc    Ban or unban user
 * @access  Private (Admin)
 */
export const toggleBanUser = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return next(new AppError('User not found', 404));
  }

  // Prevent admin from banning themselves
  if (user._id.toString() === req.user._id.toString()) {
    return next(new AppError('You cannot ban yourself', 400));
  }

  // Prevent banning other admins
  if (user.role === 'admin') {
    return next(new AppError('Cannot ban admin users', 400));
  }

  user.isBanned = !user.isBanned;
  await user.save();

  res.status(200).json({
    success: true,
    message: `User ${user.isBanned ? 'banned' : 'unbanned'} successfully`,
    data: {
      user,
    },
  });
});

/**
 * @route   GET /api/admin/sellers/pending
 * @desc    Get pending seller applications
 * @access  Private (Admin)
 */
export const getPendingSellers = catchAsync(async (req, res, next) => {
  const sellers = await User.find({
    role: 'seller',
    sellerStatus: 'pending',
  }).sort('-createdAt');

  res.status(200).json({
    success: true,
    data: {
      sellers,
      total: sellers.length,
    },
  });
});

/**
 * @route   PUT /api/admin/sellers/:id/approve
 * @desc    Approve or reject seller application
 * @access  Private (Admin)
 */
export const updateSellerStatus = catchAsync(async (req, res, next) => {
  const { status, reason } = req.body; // status: 'approved' or 'rejected'

  if (!['approved', 'rejected'].includes(status)) {
    return next(new AppError('Invalid status', 400));
  }

  const seller = await User.findById(req.params.id);

  if (!seller) {
    return next(new AppError('Seller not found', 404));
  }

  if (seller.role !== 'seller') {
    return next(new AppError('User is not a seller', 400));
  }

  seller.sellerStatus = status;
  await seller.save();

  // Send email notification (non-blocking)
  if (status === 'approved') {
    sendSellerApprovalEmail(seller).catch((err) =>
      console.error('Failed to send approval email:', err.message)
    );
  } else {
    sendSellerRejectionEmail(seller, reason).catch((err) =>
      console.error('Failed to send rejection email:', err.message)
    );
  }

  res.status(200).json({
    success: true,
    message: `Seller ${status} successfully`,
    data: {
      seller,
    },
  });
});

/**
 * @route   GET /api/admin/analytics
 * @desc    Get platform-wide analytics
 * @access  Private (Admin)
 */
export const getAnalytics = catchAsync(async (req, res, next) => {
  // Total revenue
  const revenueResult = await Order.aggregate([
    { $match: { paymentStatus: 'paid' } },
    { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
  ]);
  const totalRevenue = revenueResult[0]?.totalRevenue || 0;

  // Total orders
  const totalOrders = await Order.countDocuments();

  // Total users by role
  const totalBuyers = await User.countDocuments({ role: 'buyer' });
  const totalSellers = await User.countDocuments({ role: 'seller', sellerStatus: 'approved' });
  const pendingSellers = await User.countDocuments({ role: 'seller', sellerStatus: 'pending' });

  // Total products
  const totalProducts = await Product.countDocuments({ isActive: true });

  // Top products by sales
  const topProducts = await Order.aggregate([
    { $unwind: '$items' },
    {
      $group: {
        _id: '$items.product',
        totalSold: { $sum: '$items.quantity' },
        revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
      },
    },
    { $sort: { totalSold: -1 } },
    { $limit: 5 },
    {
      $lookup: {
        from: 'products',
        localField: '_id',
        foreignField: '_id',
        as: 'product',
      },
    },
    { $unwind: '$product' },
    {
      $project: {
        name: '$product.name',
        totalSold: 1,
        revenue: 1,
        image: { $arrayElemAt: ['$product.images.url', 0] },
      },
    },
  ]);

  // Recent orders
  const recentOrders = await Order.find()
    .populate('buyer', 'name email')
    .sort('-createdAt')
    .limit(10);

  // Revenue over last 30 days
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const revenueByDay = await Order.aggregate([
    {
      $match: {
        paymentStatus: 'paid',
        createdAt: { $gte: thirtyDaysAgo },
      },
    },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: '$totalAmount' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.status(200).json({
    success: true,
    data: {
      overview: {
        totalRevenue,
        totalOrders,
        totalBuyers,
        totalSellers,
        pendingSellers,
        totalProducts,
      },
      topProducts,
      recentOrders,
      revenueByDay,
    },
  });
});

/**
 * @route   GET /api/admin/categories
 * @desc    Get all categories
 * @access  Private (Admin)
 */
export const getCategories = catchAsync(async (req, res, next) => {
  const categories = await Category.find().sort('name');

  res.status(200).json({
    success: true,
    data: {
      categories,
    },
  });
});

/**
 * @route   POST /api/admin/categories
 * @desc    Create category
 * @access  Private (Admin)
 */
export const createCategory = catchAsync(async (req, res, next) => {
  const { name, description } = req.body;

  if (!name) {
    return next(new AppError('Category name is required', 400));
  }

  const categoryData = { name, description };

  // Upload image if provided
  if (req.file) {
    const dataURI = bufferToDataURI(req.file);
    const uploadResult = await uploadToCloudinary(dataURI, 'nexcart/categories');
    categoryData.image = uploadResult;
  }

  const category = await Category.create(categoryData);

  res.status(201).json({
    success: true,
    message: 'Category created successfully',
    data: {
      category,
    },
  });
});

/**
 * @route   PUT /api/admin/categories/:id
 * @desc    Update category
 * @access  Private (Admin)
 */
export const updateCategory = catchAsync(async (req, res, next) => {
  const { name, description, isActive } = req.body;

  let category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError('Category not found', 404));
  }

  const updateData = { name, description, isActive };

  // Upload new image if provided
  if (req.file) {
    // Delete old image if exists
    if (category.image?.publicId) {
      await deleteFromCloudinary(category.image.publicId);
    }

    const dataURI = bufferToDataURI(req.file);
    const uploadResult = await uploadToCloudinary(dataURI, 'nexcart/categories');
    updateData.image = uploadResult;
  }

  category = await Category.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Category updated successfully',
    data: {
      category,
    },
  });
});

/**
 * @route   DELETE /api/admin/categories/:id
 * @desc    Delete category
 * @access  Private (Admin)
 */
export const deleteCategory = catchAsync(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError('Category not found', 404));
  }

  // Check if category has products
  const productsCount = await Product.countDocuments({ category: req.params.id });

  if (productsCount > 0) {
    return next(
      new AppError(
        `Cannot delete category with ${productsCount} products. Please reassign or delete products first.`,
        400
      )
    );
  }

  // Delete image if exists
  if (category.image?.publicId) {
    await deleteFromCloudinary(category.image.publicId);
  }

  await Category.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Category deleted successfully',
  });
});
