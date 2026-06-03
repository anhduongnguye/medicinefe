import axiosInstance from "../axios/admin/axiosInstance";


export const getBusinesses = () => {
  return axiosInstance.get(`/admin/businesses`);
};


export const getBusinessByID = (businessId) => {
  return axiosInstance.get(`/admin/businesses/${businessId}`);
};

export const updateBusinessById = (businessId, data) => {
  return axiosInstance.patch(`/admin/businesses/${businessId}`, data);
};

export const createBusiness = (data) => {
  return axiosInstance.post(`/admin/businesses`, data);
};

export const deleteBusinessById = (businessId) => {
  return axiosInstance.delete(`/admin/businesses/${businessId}`);
};



