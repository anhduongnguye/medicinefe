import { INTEREST_LIST_MESSAGE } from '../constants/storageKeys';

export const getMessages = () => {
  try {
    const data = sessionStorage.getItem(INTEREST_LIST_MESSAGE);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Lỗi khi parse dữ liệu từ sessionStorage", error);
    return [];
  }
};

export const saveMessages = (list) => {
  sessionStorage.setItem(INTEREST_LIST_MESSAGE, JSON.stringify(list));
};

export const addToMessages = (message) => {
  const list = getMessages();
  
  // Đổi product thành message
  if (!list.some(item => item.id === message.id)) {
    const newList = [...list, message];
    saveMessages(newList);
  }
};

export const removeFromMessages = (messageId) => {
  const list = getMessages();
  const newList = list.filter(item => item.id !== messageId);
  saveMessages(newList);
  return newList;
};


export const clearMessages = () => {
  try {
    sessionStorage.removeItem(INTEREST_LIST_MESSAGE);
  } catch (error) {
    console.error("Lỗi khi xóa dữ liệu từ sessionStorage", error);
  }
};