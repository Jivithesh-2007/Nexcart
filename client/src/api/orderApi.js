import axiosInstance from './axiosInstance';

export const orderApi = {
  createPaymentIntent: () => axiosInstance.post('/orders/create-payment-intent'),
  createOrder: (orderData) => axiosInstance.post('/orders', orderData),
  getMyOrders: () => axiosInstance.get('/orders/my'),
  getOrderById: (id) => axiosInstance.get(`/orders/${id}`),
  
  // Seller endpoints
  getSellerOrders: () => axiosInstance.get('/orders/seller/my-orders'),
  updateOrderStatus: (id, status) => axiosInstance.put(`/orders/${id}/status`, { status }),
};
