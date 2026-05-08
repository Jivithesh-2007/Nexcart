import axiosInstance from './axiosInstance';

export const sellerApi = {
  getDashboard: () => axiosInstance.get('/seller/dashboard'),
};
