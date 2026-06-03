import axiosInstance from "../axios/admin/axiosInstance";

// Lấy danh sách tất cả sản phẩm
export const getProducts = () => {
  return axiosInstance.get(`/admin/products`);
};

// Lấy chi tiết một sản phẩm theo ID
export const getProductByID = (productId) => {
  return axiosInstance.get(`/admin/products/${productId}`);
};

// Cập nhật thông tin sản phẩm theo ID
export const updateProductById = (productId, data) => {
  return axiosInstance.patch(`/admin/products/${productId}`, data);
};

// Tạo sản phẩm mới
export const createProduct = (data) => {
  return axiosInstance.post(`/admin/products`, data);
};

// Xóa sản phẩm theo ID
export const deleteProductById = (productId) => {
  return axiosInstance.delete(`/admin/products/${productId}`);
};