import axiosInstance from "../axios/admin/axiosInstance";


export const updatePermissions = (data) => {
  return axiosInstance.put(`/admin/permissions`, data);
};
