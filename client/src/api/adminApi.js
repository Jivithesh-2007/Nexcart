import axiosInstance from './axiosInstance';

export const adminApi = {
  // User management
  getAllUsers: (role) => axiosInstance.get('/admin/users', { params: { role } }),
  toggleBanUser: (id) => axiosInstance.put(`/admin/users/${id}/ban`),
  
  // Seller management
  getPendingSellers: () => axiosInstance.get('/admin/sellers/pending'),
  updateSellerStatus: (id, status, reason) =>
    axiosInstance.put(`/admin/sellers/${id}/approve`, { status, reason }),
  
  // Analytics
  getAnalytics: () => axiosInstance.get('/admin/analytics'),
  
  // Category management
  getCategories: () => axiosInstance.get('/admin/categories'),
  createCategory: (formData) =>
    axiosInstance.post('/admin/categories', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateCategory: (id, formData) =>
    axiosInstance.put(`/admin/categories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteCategory: (id) => axiosInstance.delete(`/admin/categories/${id}`),
};
