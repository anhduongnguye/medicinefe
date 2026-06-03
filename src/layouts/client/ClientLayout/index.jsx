import { useSelector } from "react-redux";
import { Link, Outlet, useNavigate } from "react-router-dom";
import Header from "../../../layouts/public/PublicLayout/header"

function ClientLayout () {
  // const user = useSelector((state) => state.user.information)
  return (
    <>
    <Header /> 
    <Outlet/>
    </>
  )
}
export default ClientLayout;

// import { useEffect, useState } from "react";


// import { useDispatch, useSelector } from "react-redux";
// import { setRole } from "../../../features/admin/adminRole/adminRoleSlice";

// function Header () {
//   const adminRole = useSelector((state) => state.adminRole.role)
//   // console.log(adminRole)
//   // const dispatch = useDispatch()
//   // console.log(adminRole)
//   return (
//     <>
//     {
//       adminRole?.permissions.map((item, index) => (
//         <div key={index}>{item}</div>
//       ))
//     }
//     </>
//   )
// }
// export default Header;