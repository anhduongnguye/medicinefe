import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

function Layout() {
  // const user = useSelector((state) => state.user.information)
  // const {shop: shopId} = user
  return (
    <>
      <main className="p-0">
        <Outlet />
      </main>
    </>
  )
}
export default Layout;