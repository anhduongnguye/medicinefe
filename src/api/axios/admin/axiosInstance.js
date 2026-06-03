import axios from 'axios';
import setupInterceptors from "./setupInterceptors";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  withCredentials: true
});

setupInterceptors(axiosInstance)

export default axiosInstance;
