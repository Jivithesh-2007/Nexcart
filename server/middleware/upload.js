import multer from 'multer';
import { AppError } from './errorHandler.js';

/**
 * Configure multer for memory storage
 * Files will be stored in memory as Buffer objects
 */
const storage = multer.memoryStorage();

/**
 * File filter to accept only images
 */
const fileFilter = (req, file, cb) => {
  // Accept images only
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new AppError('Only image files are allowed', 400), false);
  }
};

/**
 * Multer upload configuration
 */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max file size
  },
});

/**
 * Middleware to handle single file upload
 */
export const uploadSingle = upload.single('image');

/**
 * Middleware to handle multiple file uploads (max 5)
 */
export const uploadMultiple = upload.array('images', 5);

/**
 * Convert buffer to base64 data URI for Cloudinary
 */
export const bufferToDataURI = (file) => {
  return `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;
};

export default upload;
