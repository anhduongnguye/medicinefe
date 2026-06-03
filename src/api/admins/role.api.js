import axiosInstance from "../axios/admin/axiosInstance";

export const getRoles = () => {
  return axiosInstance.get(`/admin/roles`);
};

export const getRoleById = (roleId) => {
  return axiosInstance.get(`/admin/roles/${roleId}`);
};


export const createRole = (data) => {
  return axiosInstance.post(`/admin/roles`, data);
};

export const deleteRoleById = (roleId) => {
  return axiosInstance.delete(`/admin/roles/${roleId}`);
};

export const updateRoleById = (roleId, data) => {
  return axiosInstance.patch(`/admin/roles/${roleId}`, data);
};
