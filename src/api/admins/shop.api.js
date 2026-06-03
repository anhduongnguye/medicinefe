import axiosInstance from "../axios/admin/axiosInstance";


export const getshops = () => {
  return axiosInstance.get(`/admin/shops`);
};
export const getshopById = (shopId) => {
  return axiosInstance.get(`/admin/shops/${shopId}`);
};
export const updateshopById = (shopId, data) => {
  return axiosInstance.patch(`/admin/shops/${shopId}`, data);
};

export const getQrShopById = (shopId, type) => {
  return axiosInstance.get(`/admin/shops/qr-shop/${shopId}?type=${type}`, { responseType: "blob" });
};