import axiosInstance from "../axios/admin/axiosInstance";


export const getAuth = () => {
  return axiosInstance.get(`/admin/auths/information`);
};

export const refreshToken = () => {
  return axiosInstance.get(`/admin/auths/refresh-token`);
};
export const login = (data) => {
  return axiosInstance.post(`/admin/auths/login`, data);
};
export const logout = () => {
  return axiosInstance.get(`/admin/auths/logout`);
};
export const logged = () => {
  return axiosInstance.get(`/admin/auths/logged`);
};

