import axiosInstance from './axiosInstance';

export const categoryApi = {
  getCategories: () => axiosInstance.get('/categories'),
  getCategoryById: (id) => axiosInstance.get(`/categories/${id}`),
};
