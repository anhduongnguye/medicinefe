import axiosInstance from "../axios/client/axiosInstance";


export const createCart = ({productId, quantity, sku}) => {
  const data = {productId, quantity, sku}
  return axiosInstance.post(`/client/carts`, data);
};

export const getQuantityCart = () => {
  return axiosInstance.get(`/client/carts/quantity`);
};

export const getCarts = () => {
  return axiosInstance.get(`/client/carts`);
};

export const deleteCartById = (cartId) => {
  return axiosInstance.delete(`/client/carts/${cartId}`);
};


export const updateCartById = (cartId, quantity) => {
  return axiosInstance.patch(`/client/carts/${cartId}`, {quantity});
};

