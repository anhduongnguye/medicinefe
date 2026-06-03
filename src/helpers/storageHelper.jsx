import { INTEREST_LIST_KEY } from '../constants/storageKeys';

export const getInterestList = () => {
  try {
    const data = sessionStorage.getItem(INTEREST_LIST_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Lỗi khi parse dữ liệu từ sessionStorage", error);
    return [];
  }
};

export const saveInterestList = (list) => {
  sessionStorage.setItem(INTEREST_LIST_KEY, JSON.stringify(list));
};

export const addToInterest = (product) => {
  const list = getInterestList();
  if (!list.some(item => item.id === product.id)) {
    const newList = [...list, product];
    saveInterestList(newList);
    return newList; // Trả về list mới để cập nhật state
  }
  return list;
};

export const removeFromInterest = (productId) => {
  const list = getInterestList();
  const newList = list.filter(item => item.id !== productId);
  saveInterestList(newList);
  return newList;
};