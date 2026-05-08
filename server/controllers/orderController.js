import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import stripe from '../config/stripe.js';
import { AppError } from '../middleware/errorHandler.js';
import { catchAsync } from '../middleware/authMiddleware.js';
import {
  sendOrderConfirmationEmail,
  sendNewOrderNotificationToSeller,
} from '../utils/sendEmail.js';

/**
 * @route   POST /api/orders/create-payment-intent
 * @desc    Create Stripe payment intent
 * @access  Private (Buyer)
 */
export const createPaymentIntent = catchAsync(async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    return next(new AppError('Cart is empty', 400));
  }

  // Verify stock availability and calculate total
  let totalAmount = 0;

  for (const item of cart.items) {
    if (!item.product.isActive) {
      return next(new AppError(`Product ${item.product.name} is no longer available`, 400));
    }

    if (item.product.stock < item.quantity) {
      return next(
        new AppError(`Insufficient stock for ${item.product.name}`, 400)
      );
    }

    const price = item.product.discountPrice || item.product.price;
    totalAmount += price * item.quantity;
  }

  // Create Stripe payment intent
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(totalAmount * 100), // Convert to cents
    currency: 'usd',
    metadata: {
      userId: req.user._id.toString(),
    },
  });

  res.status(200).json({
    success: true,
    data: {
      clientSecret: paymentIntent.client_secret,
      totalAmount,
    },
  });
});

/**
 * @route   POST /api/orders
 * @desc    Create order after successful payment
 * @access  Private (Buyer)
 */
export const createOrder = catchAsync(async (req, res, next) => {
  const { shippingAddress, stripePaymentIntentId } = req.body;

  // Verify payment intent
  const paymentIntent = await stripe.paymentIntents.retrieve(stripePaymentIntentId);

  if (paymentIntent.status !== 'succeeded') {
    return next(new AppError('Payment not completed', 400));
  }

  // Get cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    return next(new AppError('Cart is empty', 400));
  }

  // Prepare order items and update stock
  const orderItems = [];
  const sellerNotifications = new Map(); // Group items by seller

  for (const item of cart.items) {
    const product = item.product;

    // Verify stock again
    if (product.stock < item.quantity) {
      return next(new AppError(`Insufficient stock for ${product.name}`, 400));
    }

    // Reduce stock
    product.stock -= item.quantity;
    await product.save();

    const orderItem = {
      product: product._id,
      seller: product.seller,
      name: product.name,
      quantity: item.quantity,
      price: item.price,
      image: product.images[0]?.url || '',
    };

    orderItems.push(orderItem);

    // Group items by seller for notifications
    const sellerId = product.seller.toString();
    if (!sellerNotifications.has(sellerId)) {
      sellerNotifications.set(sellerId, []);
    }
    sellerNotifications.get(sellerId).push(orderItem);
  }

  // Create order
  const order = await Order.create({
    buyer: req.user._id,
    items: orderItems,
    shippingAddress,
    totalAmount: cart.totalAmount,
    stripePaymentIntentId,
    paymentStatus: 'paid',
    status: 'processing',
  });

  // Clear cart
  cart.items = [];
  await cart.save();

  // Send confirmation email to buyer (non-blocking)
  sendOrderConfirmationEmail(order, req.user).catch((err) =>
    console.error('Failed to send order confirmation:', err.message)
  );

  // Send notifications to sellers (non-blocking)
  for (const [sellerId, items] of sellerNotifications) {
    User.findById(sellerId).then((seller) => {
      if (seller) {
        sendNewOrderNotificationToSeller(seller, order, items).catch((err) =>
          console.error('Failed to send seller notification:', err.message)
        );
      }
    });
  }

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: {
      order,
    },
  });
});

/**
 * @route   GET /api/orders/my
 * @desc    Get buyer's order history
 * @access  Private (Buyer)
 */
export const getMyOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find({ buyer: req.user._id })
    .populate('items.product', 'name images')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    data: {
      orders,
      total: orders.length,
    },
  });
});

/**
 * @route   GET /api/orders/:id
 * @desc    Get order by ID
 * @access  Private
 */
export const getOrderById = catchAsync(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate('buyer', 'name email phone')
    .populate('items.product', 'name images')
    .populate('items.seller', 'name businessName email');

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  // Check authorization
  const isBuyer = order.buyer._id.toString() === req.user._id.toString();
  const isSeller = order.items.some(
    (item) => item.seller._id.toString() === req.user._id.toString()
  );
  const isAdmin = req.user.role === 'admin';

  if (!isBuyer && !isSeller && !isAdmin) {
    return next(new AppError('Not authorized to view this order', 403));
  }

  res.status(200).json({
    success: true,
    data: {
      order,
    },
  });
});

/**
 * @route   GET /api/orders/seller/my-orders
 * @desc    Get seller's received orders
 * @access  Private (Seller)
 */
export const getSellerOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find({ 'items.seller': req.user._id })
    .populate('buyer', 'name email phone')
    .populate('items.product', 'name images')
    .sort('-createdAt');

  // Filter items to show only seller's products
  const filteredOrders = orders.map((order) => {
    const orderObj = order.toObject();
    orderObj.items = orderObj.items.filter(
      (item) => item.seller.toString() === req.user._id.toString()
    );
    return orderObj;
  });

  res.status(200).json({
    success: true,
    data: {
      orders: filteredOrders,
      total: filteredOrders.length,
    },
  });
});

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status (seller only)
 * @access  Private (Seller)
 */
export const updateOrderStatus = catchAsync(async (req, res, next) => {
  const { status } = req.body;

  const validStatuses = ['processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status)) {
    return next(new AppError('Invalid status', 400));
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new AppError('Order not found', 404));
  }

  // Check if seller has items in this order
  const hasSellersItems = order.items.some(
    (item) => item.seller.toString() === req.user._id.toString()
  );

  if (!hasSellersItems) {
    return next(new AppError('Not authorized to update this order', 403));
  }

  // Update status
  order.status = status;

  if (status === 'delivered') {
    order.deliveredAt = Date.now();
  }

  await order.save();

  // Emit socket event to buyer
  const io = req.app.get('io');
  if (io) {
    io.to(`user:${order.buyer}`).emit('orderStatusUpdated', {
      orderId: order._id,
      status: order.status,
      message: `Your order status has been updated to: ${order.status}`,
    });
  }

  res.status(200).json({
    success: true,
    message: 'Order status updated',
    data: {
      order,
    },
  });
});

/**
 * @route   POST /api/orders/webhook
 * @desc    Stripe webhook for payment confirmation
 * @access  Public (Stripe)
 */
export const stripeWebhook = catchAsync(async (req, res, next) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle payment_intent.succeeded event
  if (event.type === 'payment_intent.succeeded') {
    const paymentIntent = event.data.object;

    // Update order payment status
    await Order.findOneAndUpdate(
      { stripePaymentIntentId: paymentIntent.id },
      { paymentStatus: 'paid' }
    );

    console.log(`✅ Payment confirmed: ${paymentIntent.id}`);
  }

  res.status(200).json({ received: true });
});
