import axiosInstance from "../axios/client/axiosInstance";

export const sentMessage = ({message, historyMessages}) => {
  const data = {message, historyMessages}
  return axiosInstance.post(`/client/chat-bots`, data);
};