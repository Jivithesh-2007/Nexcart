import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { catchAsync } from '../middleware/authMiddleware.js';

/**
 * @route   GET /api/seller/dashboard
 * @desc    Get seller dashboard analytics
 * @access  Private (Seller)
 */
export const getSellerDashboard = catchAsync(async (req, res, next) => {
  const sellerId = req.user._id;

  // Total revenue from seller's products
  const revenueResult = await Order.aggregate([
    { $match: { paymentStatus: 'paid' } },
    { $unwind: '$items' },
    { $match: { 'items.seller': sellerId } },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
      },
    },
  ]);
  const totalRevenue = revenueResult[0]?.totalRevenue || 0;

  // Total orders containing seller's products
  const totalOrders = await Order.countDocuments({ 'items.seller': sellerId });

  // Pending orders
  const pendingOrders = await Order.countDocuments({
    'items.seller': sellerId,
    status: { $in: ['pending', 'processing'] },
  });

  // Total products
  const totalProducts = await Product.countDocuments({ seller: sellerId });

  // Low stock products (stock < 10)
  const lowStockProducts = await Product.find({
    seller: sellerId,
    stock: { $lt: 10, $gt: 0 },
  })
    .select('name stock images')
    .limit(10);

  // Out of stock products
  const outOfStockCount = await Product.countDocuments({
    seller: sellerId,
    stock: 0,
  });

  // Average rating
  const ratingResult = await Product.aggregate([
    { $match: { seller: sellerId } },
    {
      $group: {
        _id: null,
        avgRating: { $avg: '$ratings' },
        totalReviews: { $sum: '$numReviews' },
      },
    },
  ]);
  const avgRating = ratingResult[0]?.avgRating || 0;
  const totalReviews = ratingResult[0]?.totalReviews || 0;

  // Top 5 products by sales
  const topProducts = await Order.aggregate([
    { $match: { paymentStatus: 'paid' } },
    { $unwind: '$items' },
    { $match: { 'items.seller': sellerId } },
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
    { $unwind: '$items' },
    { $match: { 'items.seller': sellerId } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        revenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // Recent orders
  const recentOrders = await Order.find({ 'items.seller': sellerId })
    .populate('buyer', 'name email')
    .sort('-createdAt')
    .limit(10);

  // Filter items to show only seller's products
  const filteredRecentOrders = recentOrders.map((order) => {
    const orderObj = order.toObject();
    orderObj.items = orderObj.items.filter(
      (item) => item.seller.toString() === sellerId.toString()
    );
    return orderObj;
  });

  res.status(200).json({
    success: true,
    data: {
      overview: {
        totalRevenue,
        totalOrders,
        pendingOrders,
        totalProducts,
        outOfStockCount,
        avgRating: avgRating.toFixed(1),
        totalReviews,
      },
      topProducts,
      revenueByDay,
      recentOrders: filteredRecentOrders,
      lowStockProducts,
    },
  });
});
