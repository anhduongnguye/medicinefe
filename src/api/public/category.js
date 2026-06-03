import axiosInstance from "../axios/public/axiosInstance";

export const getCategories = () => {
  return axiosInstance.get(`/public/categories`);
};