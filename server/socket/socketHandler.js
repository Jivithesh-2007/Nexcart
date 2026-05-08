/**
 * Socket.io handler for real-time features
 */

// Store connected users: { userId: socketId }
const connectedUsers = new Map();

export const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`✅ Socket connected: ${socket.id}`);

    // User joins with their user ID
    socket.on('join', (userId) => {
      connectedUsers.set(userId, socket.id);
      socket.join(`user:${userId}`);
      console.log(`User ${userId} joined with socket ${socket.id}`);
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      // Remove user from connected users
      for (const [userId, socketId] of connectedUsers.entries()) {
        if (socketId === socket.id) {
          connectedUsers.delete(userId);
          console.log(`User ${userId} disconnected`);
          break;
        }
      }
    });
  });

  return io;
};

/**
 * Emit order status update to buyer
 * @param {object} io - Socket.io instance
 * @param {string} buyerId - Buyer user ID
 * @param {object} order - Order object
 */
export const emitOrderStatusUpdate = (io, buyerId, order) => {
  io.to(`user:${buyerId}`).emit('orderStatusUpdated', {
    orderId: order._id,
    status: order.status,
    message: `Your order status has been updated to: ${order.status}`,
  });
};

/**
 * Emit new order notification to seller
 * @param {object} io - Socket.io instance
 * @param {string} sellerId - Seller user ID
 * @param {object} order - Order object
 */
export const emitNewOrderNotification = (io, sellerId, order) => {
  io.to(`user:${sellerId}`).emit('newOrder', {
    orderId: order._id,
    message: 'You have received a new order!',
  });
};

export default initializeSocket;
