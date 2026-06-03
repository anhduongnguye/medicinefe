import axiosInstance from "../axios/admin/axiosInstance";


export const getShopPlanLogs = () => {
  return axiosInstance.get(`/admin/shop-plan-logs`);
};
export const getShopPlanLogById = (shopPlanLogId) => {
  return axiosInstance.get(`/admin/shop-plan-logs/${shopPlanLogId}`);
};