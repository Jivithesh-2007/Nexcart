import Product from '../models/Product.js';
import { AppError } from '../middleware/errorHandler.js';
import { catchAsync } from '../middleware/authMiddleware.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import { bufferToDataURI } from '../middleware/upload.js';
import ApiFeatures from '../utils/apiFeatures.js';

/**
 * @route   GET /api/products
 * @desc    Get all products with search, filter, sort, pagination
 * @access  Public
 */
export const getProducts = catchAsync(async (req, res, next) => {
  // Count total products matching the query
  const features = new ApiFeatures(Product.find({ isActive: true }), req.query)
    .search()
    .filter();

  const totalProducts = await Product.countDocuments(features.query.getFilter());

  // Apply pagination and sorting
  const apiFeatures = new ApiFeatures(
    Product.find({ isActive: true }).populate('category', 'name slug').populate('seller', 'name businessName'),
    req.query
  )
    .search()
    .filter()
    .sort()
    .paginate();

  const products = await apiFeatures.query;

  // Calculate pagination metadata
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 12;
  const pages = Math.ceil(totalProducts / limit);

  res.status(200).json({
    success: true,
    data: {
      products,
      pagination: {
        total: totalProducts,
        page,
        pages,
        limit,
      },
    },
  });
});

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
export const getProductById = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id)
    .populate('category', 'name slug')
    .populate('seller', 'name businessName email')
    .populate('reviews.user', 'name avatar');

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  res.status(200).json({
    success: true,
    data: {
      product,
    },
  });
});

/**
 * @route   POST /api/products
 * @desc    Create a new product (seller only)
 * @access  Private (Seller)
 */
export const createProduct = catchAsync(async (req, res, next) => {
  const { name, description, price, discountPrice, stock, category } = req.body;

  // Check if images are uploaded
  if (!req.files || req.files.length === 0) {
    return next(new AppError('Please upload at least one product image', 400));
  }

  // Upload images to Cloudinary
  const imageUploadPromises = req.files.map((file) => {
    const dataURI = bufferToDataURI(file);
    return uploadToCloudinary(dataURI, 'nexcart/products');
  });

  const uploadedImages = await Promise.all(imageUploadPromises);

  // Create product
  const product = await Product.create({
    name,
    description,
    price,
    discountPrice,
    stock,
    category,
    seller: req.user._id,
    images: uploadedImages,
  });

  // Populate category and seller
  await product.populate('category', 'name slug');
  await product.populate('seller', 'name businessName');

  res.status(201).json({
    success: true,
    message: 'Product created successfully',
    data: {
      product,
    },
  });
});

/**
 * @route   PUT /api/products/:id
 * @desc    Update product (seller only - own products)
 * @access  Private (Seller)
 */
export const updateProduct = catchAsync(async (req, res, next) => {
  let product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  // Check if user is the product owner
  if (product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to update this product', 403));
  }

  const { name, description, price, discountPrice, stock, category } = req.body;

  // Update basic fields
  const updateData = {
    name,
    description,
    price,
    discountPrice,
    stock,
    category,
  };

  // Handle new image uploads if provided
  if (req.files && req.files.length > 0) {
    // Delete old images from Cloudinary
    const deletePromises = product.images.map((img) =>
      deleteFromCloudinary(img.publicId)
    );
    await Promise.all(deletePromises);

    // Upload new images
    const imageUploadPromises = req.files.map((file) => {
      const dataURI = bufferToDataURI(file);
      return uploadToCloudinary(dataURI, 'nexcart/products');
    });

    updateData.images = await Promise.all(imageUploadPromises);
  }

  product = await Product.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  })
    .populate('category', 'name slug')
    .populate('seller', 'name businessName');

  res.status(200).json({
    success: true,
    message: 'Product updated successfully',
    data: {
      product,
    },
  });
});

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product (seller only - own products)
 * @access  Private (Seller)
 */
export const deleteProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  // Check if user is the product owner
  if (product.seller.toString() !== req.user._id.toString()) {
    return next(new AppError('Not authorized to delete this product', 403));
  }

  // Delete images from Cloudinary
  const deletePromises = product.images.map((img) => deleteFromCloudinary(img.publicId));
  await Promise.all(deletePromises);

  // Delete product
  await Product.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Product deleted successfully',
  });
});

/**
 * @route   GET /api/products/seller/my-products
 * @desc    Get seller's own products
 * @access  Private (Seller)
 */
export const getSellerProducts = catchAsync(async (req, res, next) => {
  const products = await Product.find({ seller: req.user._id })
    .populate('category', 'name slug')
    .sort('-createdAt');

  res.status(200).json({
    success: true,
    data: {
      products,
      total: products.length,
    },
  });
});

/**
 * @route   POST /api/products/:id/reviews
 * @desc    Add product review (buyer only)
 * @access  Private (Buyer)
 */
export const addProductReview = catchAsync(async (req, res, next) => {
  const { rating, comment } = req.body;

  const product = await Product.findById(req.params.id);

  if (!product) {
    return next(new AppError('Product not found', 404));
  }

  // Check if user already reviewed this product
  const alreadyReviewed = product.reviews.find(
    (review) => review.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    return next(new AppError('You have already reviewed this product', 400));
  }

  // Add review
  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);

  // Calculate new ratings
  product.calculateRatings();

  await product.save();

  res.status(201).json({
    success: true,
    message: 'Review added successfully',
    data: {
      product,
    },
  });
});

/**
 * @route   GET /api/products/top/rated
 * @desc    Get top rated products
 * @access  Public
 */
export const getTopRatedProducts = catchAsync(async (req, res, next) => {
  const limit = Number(req.query.limit) || 10;

  const products = await Product.find({ isActive: true })
    .sort('-ratings -numReviews')
    .limit(limit)
    .populate('category', 'name slug')
    .populate('seller', 'name businessName');

  res.status(200).json({
    success: true,
    data: {
      products,
    },
  });
});
