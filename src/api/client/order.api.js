import axiosInstance from "../axios/client/axiosInstance";

export const getOrders = () => {
  return axiosInstance.get(`/client/orders`);
};

export const getOrderById = (orderId) => {
  return axiosInstance.get(`/client/orders/${orderId}`);
};

export const createOrder = (data) => {
  return axiosInstance.post(`/client/orders`, data);
};

export const updateOrderById = (orderId) => {
  return axiosInstance.patch(`/client/orders/${orderId}`);
};