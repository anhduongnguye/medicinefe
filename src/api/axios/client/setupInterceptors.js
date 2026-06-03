import { refreshToken } from "../../client/auth.api";
const setupInterceptors = (axiosInstance) => {
  axiosInstance.interceptors.response.use(
  (response) => {
    console.log("successFull URL:",response.config.url)
    return response;
  }, 
  async (error) => {
  
    if (!error.config) {
      return Promise.reject(error);
    }
    const originalRequest = error.config
    if (error.response?.status === 401  && !(originalRequest.url.includes("/client/auths/refresh-token")) && !(originalRequest.url.includes("/client/auths/logout")) && !(originalRequest._retry)) {
      // Vào đây nuế 401 nhưng phải không phải là các điều kiện sau
      originalRequest._retry = true
      try {
        const response = await refreshToken();
        if (response.status === 200 ) {
          return axiosInstance(originalRequest);
        }
      } catch (error) {
        if (originalRequest.url.includes("/client/auths/logged")) {
          return Promise.reject(error);
        }
        if (originalRequest.url.includes("/client/auths/information")) {
          // Mới thêm vào sáng nay lỗi vì bên chỗ public cũng cũng tự lấy information, kiểm tra người này đang nhập, nên khi kiểm tra lỗi ở /, lại mở tiép ở /, gây vô hạn
          return Promise.reject(error);
        }
        window.location.href = "/client/auths/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);
};

export default setupInterceptors;
