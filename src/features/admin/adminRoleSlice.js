import { createSlice } from '@reduxjs/toolkit';

const initialState = { role: {} };

const adminRoleSlice = createSlice({
  name: 'adminRole',
  initialState,
  reducers: {
    setRole: (state, action) => { state.role = action.payload}
  },
});

export const { setRole } = adminRoleSlice.actions;
export default adminRoleSlice.reducer;