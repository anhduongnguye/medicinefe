import axiosInstance from "../axios/public/axiosInstance";



export const getPosts = () => {
  return axiosInstance.get(`/public/posts`);
};

export const getPostById = (postId) => {
  return axiosInstance.get(`/public/posts/${postId}`);
};
