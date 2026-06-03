import axiosInstance from "../axios/admin/axiosInstance";



export const getInformation = () => {
  return axiosInstance.get(`/admin/mes/information`);
};
export const updateInformation = (data) => {
  return axiosInstance.patch(`/admin/mes/edit`, data);
};