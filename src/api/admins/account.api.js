import axiosInstance from "../axios/admin/axiosInstance";



export const getAccounts = () => {
  return axiosInstance.get(`/admin/accounts`);
};

export const createAccount = (data) => {
  return axiosInstance.post(`/admin/accounts`, data);
};

export const getAccountById = (accountId) => {
  return axiosInstance.get(`/admin/accounts/${accountId}`);
};
export const updateAccountById = (accountId, data) => {
  return axiosInstance.patch(`/admin/accounts/${accountId}`, data);
};



export const deleteAccountById = (accountId) => {
  return axiosInstance.delete(`/admin/accounts/${accountId}`)
}