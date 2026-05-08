import axiosInstance from './axiosInstance';

export const cartApi = {
  getCart: () => axiosInstance.get('/cart'),
  addToCart: (data) => axiosInstance.post('/cart', data),
  updateCartItem: (itemId, data) => axiosInstance.put(`/cart/${itemId}`, data),
  removeFromCart: (itemId) => axiosInstance.delete(`/cart/${itemId}`),
  clearCart: () => axiosInstance.delete('/cart'),
};
