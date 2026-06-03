import axiosInstance from "../axios/admin/axiosInstance";


export const getShopPlans = () => {
  return axiosInstance.get(`/admin/shop-plans`);
};
export const getShopPlanById = (shopId) => {
  return axiosInstance.get(`/admin/shop-plans/${shopId}`);
};
export const updateShopPlanById = (shopId, data) => {
  return axiosInstance.patch(`/admin/shop-plans/${shopId}`, data);
};

export const createShopPlan = (data) => {
  return axiosInstance.post(`/admin/shop-plans`, data);
};

export const deleteShopPlanById = (shopPlanId) => {
  return axiosInstance.delete(`/admin/shop-plans/${shopPlanId}`);
};



