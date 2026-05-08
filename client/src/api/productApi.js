import axiosInstance from './axiosInstance';

export const productApi = {
  getProducts: (params) => axiosInstance.get('/products', { params }),
  getProductById: (id) => axiosInstance.get(`/products/${id}`),
  getTopRated: (limit = 10) => axiosInstance.get(`/products/top/rated?limit=${limit}`),
  
  // Seller endpoints
  getSellerProducts: () => axiosInstance.get('/products/seller/my-products'),
  createProduct: (formData) =>
    axiosInstance.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateProduct: (id, formData) =>
    axiosInstance.put(`/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteProduct: (id) => axiosInstance.delete(`/products/${id}`),
  
  // Review
  addReview: (id, reviewData) => axiosInstance.post(`/products/${id}/reviews`, reviewData),
};
