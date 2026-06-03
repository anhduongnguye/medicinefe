import { useState, useEffect } from 'react';
import * as storage from '../helpers/storageHelper';

export const useInterestList = () => {
  const [interestList, setInterestList] = useState([]);

  // Load dữ liệu lần đầu khi component mount
  useEffect(() => {
    setInterestList(storage.getInterestList());
  }, []);

  const add = (product) => {
    const newList = storage.addToInterest(product);
    setInterestList(newList);
  };

  const remove = (productId) => {
    const newList = storage.removeFromInterest(productId);
    setInterestList(newList);
  };

  const clearAll = () => {
    sessionStorage.removeItem('interest_list');
    setInterestList([]);
  };

  return { interestList, add, remove, clearAll };
};