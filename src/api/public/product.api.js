import axiosInstance from "../axios/public/axiosInstance";

export const getProducts = ({ page, limit, categoryId, query }) => {
  return axiosInstance.get("/public/products", {params: { page, limit, categoryId, query}});
};
export const getProductById = ({ productId }) => {
  return axiosInstance.get(`/public/products/${productId}`);
};