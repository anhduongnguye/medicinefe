import axiosInstance from "../axios/client/axiosInstance";



export const getAuth = () => {
  return axiosInstance.get(`/client/auths/information`);
};

export const refreshToken = () => {
  return axiosInstance.get(`/client/auths/refresh-token`);
};

export const login = (data) => {
  return axiosInstance.post(`/client/auths/login`, data);
};
export const logout = () => {
  return axiosInstance.get(`/client/auths/logout`);
};
export const logged = () => {
  return axiosInstance.get(`/client/auths/logged`);
};
export const register = (data) => {
  return axiosInstance.post(`/client/auths/register`, data);
};

export const verifyOtp = (data) => {
  return axiosInstance.post(`/client/auths/register/verify-otp`, data);
};




