import axiosInstance from "../axios/admin/axiosInstance";


export const getPaymentShopPlans = () => {
  return axiosInstance.get(`/admin/payment-shop-plans`);
};
export const getPaymentShopPlanById = (paymentShopPlanId) => {
  return axiosInstance.get(`/admin/payment-shop-plans/${paymentShopPlanId}`);
};
export const updatePaymentShopPlanById = (paymentShopPlanId, data) => {
  return axiosInstance.patch(`/admin/payment-shop-plans/${paymentShopPlanId}`, data);
};