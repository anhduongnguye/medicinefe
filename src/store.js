import { configureStore } from '@reduxjs/toolkit';
import adminRoleReducer from './features/admin/adminRoleSlice';
import accountReducer from "./features/admin/accountSlice";
import userReducer from './features/client/userSlice';
import cartReducer from './features/client/cartSlice';



export const store = configureStore({
  reducer: {
    adminRole: adminRoleReducer,
    account: accountReducer, 
    user: userReducer,
    cart: cartReducer
  },
});



// Cách dùng
//   dispatch acction tương ứng, sẽ gọi reducer tương ứng
//   const dispatch = useDispatch()
//   dispatch(setRole(response.data.data))

// Cách gọi

//   const adminRole = useSelector((state) => state.adminRole.role)




