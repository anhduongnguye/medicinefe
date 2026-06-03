import axiosInstance from "../axios/admin/axiosInstance";

// Lấy danh sách tất cả danh mục
export const getCategories = () => {
  return axiosInstance.get(`/admin/categories`);
};

// Lấy chi tiết một danh mục theo ID
export const getCategoryById = (categoryId) => {
  return axiosInstance.get(`/admin/categories/${categoryId}`);
};

// Cập nhật thông tin danh mục theo ID
export const updateCategoryById = (categoryId, data) => {
  return axiosInstance.patch(`/admin/categories/${categoryId}`, data);
};

// Tạo danh mục mới
export const createCategory = (data) => {
  return axiosInstance.post(`/admin/categories`, data);
};

// Xóa danh mục theo ID
export const deleteCategoryById = (categoryId) => {
  return axiosInstance.delete(`/admin/categories/${categoryId}`);
};