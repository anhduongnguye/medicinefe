import axiosInstance from "../axios/client/axiosInstance";


export const getUser = () => {
  return axiosInstance.get(`/client/users`);
};

export const updateUser = (data) => {
  return axiosInstance.patch(`/client/users`, data);
};
