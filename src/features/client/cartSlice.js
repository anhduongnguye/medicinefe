import { createSlice } from '@reduxjs/toolkit';

const initialState = { quantityCart: 0 };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setQuantityCart: (state, action) => { state.quantityCart = action.payload},
  },
});

export const { setQuantityCart } = cartSlice.actions;
export default cartSlice.reducer;