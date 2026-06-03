import { Outlet } from "react-router-dom";
import Footer from "./footer.jsx"
import Header from "./header.jsx"


import MenuHeader from "./menu.jsx"

function PublicLayout() {
  return (
    <> 
      <Header /> 
      <MenuHeader />
      <Outlet />
    </>
  )
}
export default PublicLayout;