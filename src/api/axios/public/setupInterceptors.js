
const setupInterceptors = (axiosInstance) => {
  axiosInstance.interceptors.response.use(
    (response) => {
      return response;
    }, 
    async (error) => {
      return Promise.reject(error);
    }
  )
};

export default setupInterceptors;
