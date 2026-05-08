import User from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';
import { catchAsync } from '../middleware/authMiddleware.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
} from '../utils/generateTokens.js';
import { sendWelcomeEmail } from '../utils/sendEmail.js';

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user (buyer or seller)
 * @access  Public
 */
export const register = catchAsync(async (req, res, next) => {
  const { name, email, password, role, businessName, businessDescription } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('Email already registered', 400));
  }

  // Create user object
  const userData = {
    name,
    email,
    password,
    role: role || 'buyer',
  };

  // Add seller-specific fields if role is seller
  if (role === 'seller') {
    userData.businessName = businessName || '';
    userData.businessDescription = businessDescription || '';
    userData.sellerStatus = 'pending';
  }

  // Create user
  const user = await User.create(userData);

  // Generate tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();

  // Set refresh token cookie
  setRefreshTokenCookie(res, refreshToken);

  // Send welcome email (non-blocking)
  sendWelcomeEmail(user).catch((err) =>
    console.error('Failed to send welcome email:', err.message)
  );

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: {
      user,
      accessToken,
    },
  });
});

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
export const login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  // Find user and include password field
  const user = await User.findOne({ email }).select('+password');

  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Check if user is banned
  if (user.isBanned) {
    return next(new AppError('Your account has been banned', 403));
  }

  // Generate tokens
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  // Save refresh token to database
  user.refreshToken = refreshToken;
  await user.save();

  // Set refresh token cookie
  setRefreshTokenCookie(res, refreshToken);

  // Remove password from response
  user.password = undefined;

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user,
      accessToken,
    },
  });
});

/**
 * @route   POST /api/auth/refresh
 * @desc    Refresh access token using refresh token
 * @access  Public
 */
export const refreshAccessToken = catchAsync(async (req, res, next) => {
  const { refreshToken } = req.cookies;

  if (!refreshToken) {
    return next(new AppError('No refresh token provided', 401));
  }

  // Verify refresh token
  let decoded;
  try {
    decoded = verifyToken(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (error) {
    clearRefreshTokenCookie(res);
    return next(new AppError('Invalid or expired refresh token', 401));
  }

  // Find user and verify refresh token matches
  const user = await User.findById(decoded.id).select('+refreshToken');

  if (!user || user.refreshToken !== refreshToken) {
    clearRefreshTokenCookie(res);
    return next(new AppError('Invalid refresh token', 401));
  }

  // Check if user is banned
  if (user.isBanned) {
    clearRefreshTokenCookie(res);
    return next(new AppError('Your account has been banned', 403));
  }

  // Generate new access token
  const accessToken = generateAccessToken(user._id);

  res.status(200).json({
    success: true,
    message: 'Access token refreshed',
    data: {
      accessToken,
    },
  });
});

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user
 * @access  Private
 */
export const logout = catchAsync(async (req, res, next) => {
  // Clear refresh token from database
  await User.findByIdAndUpdate(req.user._id, { refreshToken: null });

  // Clear refresh token cookie
  clearRefreshTokenCookie(res);

  res.status(200).json({
    success: true,
    message: 'Logout successful',
  });
});

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged-in user
 * @access  Private
 */
export const getMe = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user._id);

  res.status(200).json({
    success: true,
    data: {
      user,
    },
  });
});

/**
 * @route   PUT /api/auth/update-profile
 * @desc    Update user profile
 * @access  Private
 */
export const updateProfile = catchAsync(async (req, res, next) => {
  const { name, phone, address } = req.body;

  const updateData = {};
  if (name) updateData.name = name;
  if (phone) updateData.phone = phone;
  if (address) updateData.address = address;

  const user = await User.findByIdAndUpdate(req.user._id, updateData, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      user,
    },
  });
});

/**
 * @route   PUT /api/auth/change-password
 * @desc    Change user password
 * @access  Private
 */
export const changePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return next(new AppError('Please provide current and new password', 400));
  }

  // Get user with password
  const user = await User.findById(req.user._id).select('+password');

  // Verify current password
  if (!(await user.comparePassword(currentPassword))) {
    return next(new AppError('Current password is incorrect', 401));
  }

  // Update password
  user.password = newPassword;
  await user.save();

  res.status(200).json({
    success: true,
    message: 'Password changed successfully',
  });
});
