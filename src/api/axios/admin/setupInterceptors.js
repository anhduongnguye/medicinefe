import { refreshToken } from "../../admins/auth.api";
const setupInterceptors = (axiosInstance) => {
  axiosInstance.interceptors.response.use(
  (response) => {
    console.log("successFull URL:",response.config.url)
    return response
  }, 
  async (error) => {
    if (!error.config) {
      return Promise.reject(error);
    }
    console.log("error URL:",error.config.url)
    if (error.response?.status === 403)
        window.location.href = "/admin/404";
    const originalRequest = error.config
    if (error.response?.status === 401  && !(originalRequest.url.includes("/admin/auths/refresh-token")) && !(originalRequest.url.includes("/admin/auths/logout")) && !(originalRequest._retry)) {
      originalRequest._retry = true
      try {
        const response = await refreshToken();
        if (response.status === 200 ) {
          return axiosInstance(originalRequest);
        }
      } catch (error) {
        if (originalRequest.url.includes("/admin/auths/logged")) {
          return Promise.reject(error);
        }
        window.location.href = "/admin/auths/login";
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  }
);
};

export default setupInterceptors;
