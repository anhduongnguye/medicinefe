import axiosInstance from "../axios/admin/axiosInstance";

// Lấy danh sách tất cả đơn hàng
export const getOrders = () => {
  return axiosInstance.get(`/admin/orders`);
};

// Lấy chi tiết một đơn hàng theo ID
export const getOrderById = (orderId) => {
  return axiosInstance.get(`/admin/orders/${orderId}`);
};

// Cập nhật trạng thái hoặc thông tin đơn hàng (Ví dụ: Chờ hàng -> Đang giao)
export const updateOrderById = (orderId, data) => {
  return axiosInstance.patch(`/admin/orders/${orderId}`, data);
};

// Tạo đơn hàng mới (Nếu admin có quyền tạo hộ khách)
export const createOrder = (data) => {
  return axiosInstance.post(`/admin/orders`, data);
};

// Xóa đơn hàng theo ID
export const deleteOrderById = (orderId) => {
  return axiosInstance.delete(`/admin/orders/${orderId}`);
};