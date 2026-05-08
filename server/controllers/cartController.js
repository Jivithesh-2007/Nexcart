import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { AppError } from '../middleware/errorHandler.js';
import { catchAsync } from '../middleware/authMiddleware.js';

/**
 * @route   GET /api/cart
 * @desc    Get user's cart
 * @access  Private
 */
export const getCart = catchAsync(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate({
    path: 'items.product',
    select: 'name price discountPrice images stock seller',
  });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  res.status(200).json({
    success: true,
    data: {
      cart,
    },
  });
});

/**
 * @route   POST /api/cart
 * @desc    Add item to cart
 * @access  Private
 */
export const addToCart = catchAsync(async (req, res, next) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return next(new AppError('Product ID and quantity are required', 400));
  }

  // Check if product exists and has sufficient stock
  const product = await Product.findById(productId);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  if (!product.isActive) {
    return next(new AppError('Product is not available', 400));
  }

  if (product.stock < quantity) {
    return next(new AppError('Insufficient stock available', 400));
  }

  // Get or create cart
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  // Check if product already in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId
  );

  const price = product.discountPrice || product.price;

  if (existingItemIndex > -1) {
    // Update quantity
    const newQuantity = cart.items[existingItemIndex].quantity + quantity;

    if (product.stock < newQuantity) {
      return next(new AppError('Insufficient stock available', 400));
    }

    cart.items[existingItemIndex].quantity = newQuantity;
    cart.items[existingItemIndex].price = price;
  } else {
    // Add new item
    cart.items.push({
      product: productId,
      quantity,
      price,
    });
  }

  await cart.save();

  // Populate product details
  cart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    select: 'name price discountPrice images stock seller',
  });

  res.status(200).json({
    success: true,
    message: 'Item added to cart',
    data: {
      cart,
    },
  });
});

/**
 * @route   PUT /api/cart/:itemId
 * @desc    Update cart item quantity
 * @access  Private
 */
export const updateCartItem = catchAsync(async (req, res, next) => {
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return next(new AppError('Quantity must be at least 1', 400));
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  const itemIndex = cart.items.findIndex(
    (item) => item._id.toString() === req.params.itemId
  );

  if (itemIndex === -1) {
    return next(new AppError('Item not found in cart', 404));
  }

  // Check stock availability
  const product = await Product.findById(cart.items[itemIndex].product);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  if (product.stock < quantity) {
    return next(new AppError('Insufficient stock available', 400));
  }

  // Update quantity
  cart.items[itemIndex].quantity = quantity;
  cart.items[itemIndex].price = product.discountPrice || product.price;

  await cart.save();

  // Populate product details
  cart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    select: 'name price discountPrice images stock seller',
  });

  res.status(200).json({
    success: true,
    message: 'Cart updated',
    data: {
      cart,
    },
  });
});

/**
 * @route   DELETE /api/cart/:itemId
 * @desc    Remove item from cart
 * @access  Private
 */
export const removeFromCart = catchAsync(async (req, res, next) => {
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  const itemIndex = cart.items.findIndex(
    (item) => item._id.toString() === req.params.itemId
  );

  if (itemIndex === -1) {
    return next(new AppError('Item not found in cart', 404));
  }

  // Remove item
  cart.items.splice(itemIndex, 1);

  await cart.save();

  // Populate product details
  cart = await Cart.findById(cart._id).populate({
    path: 'items.product',
    select: 'name price discountPrice images stock seller',
  });

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
    data: {
      cart,
    },
  });
});

/**
 * @route   DELETE /api/cart
 * @desc    Clear cart
 * @access  Private
 */
export const clearCart = catchAsync(async (req, res, next) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return next(new AppError('Cart not found', 404));
  }

  cart.items = [];
  await cart.save();

  res.status(200).json({
    success: true,
    message: 'Cart cleared',
    data: {
      cart,
    },
  });
});
