import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { AppError } from './errorHandler.js';

/**
 * Async wrapper to avoid try-catch repetition
 */
export const catchAsync = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Protect routes - verify JWT access token
 */
export const protect = catchAsync(async (req, res, next) => {
  let token;

  // Check for token in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Not authorized, no token provided', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // Get user from token
    req.user = await User.findById(decoded.id).select('-password -refreshToken');

    if (!req.user) {
      return next(new AppError('User not found', 404));
    }

    // Check if user is banned
    if (req.user.isBanned) {
      return next(new AppError('Your account has been banned', 403));
    }

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(new AppError('Token expired, please refresh', 401));
    }
    return next(new AppError('Not authorized, invalid token', 401));
  }
});

/**
 * Authorize specific roles
 * @param  {...string} roles - Allowed roles
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError(`Role '${req.user.role}' is not authorized to access this route`, 403)
      );
    }

    // Additional check for sellers - must be approved
    if (req.user.role === 'seller' && req.user.sellerStatus !== 'approved') {
      return next(
        new AppError('Your seller account is not approved yet', 403)
      );
    }

    next();
  };
};
