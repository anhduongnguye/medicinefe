import { createSlice } from '@reduxjs/toolkit';

const initialState = { information: null };

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => { state.information = action.payload}
  },
});

export const { setUser } = userSlice.actions;
export default userSlice.reducer;