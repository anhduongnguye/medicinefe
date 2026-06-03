import { NavLink } from "react-router-dom";
import { TiBusinessCard } from "react-icons/ti"
import { RiAccountCircleLine } from "react-icons/ri";
import { IoPersonAddOutline } from "react-icons/io5";
import { CiShop } from "react-icons/ci";
import { BsQrCodeScan } from "react-icons/bs";
import { SiFusionauth } from "react-icons/si";
import { TbBrandAuth0 } from "react-icons/tb";
import { IoBusiness } from "react-icons/io5";
import { MdOutlineAddHomeWork } from "react-icons/md";
import { CiLogout } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { FaUserEdit } from "react-icons/fa";
import { FaHornbill } from "react-icons/fa";
function SideBar() {
  return (
    <div className="w-72 bg-white border-r border-gray-200 p-6 fixed top-16 bottom-0 overflow-y-auto">
       {/* me */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Me</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/mes/information"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <CiUser className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Informations</h3>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/mes/edit"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <FaUserEdit className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Change information</h3>
            </NavLink>
          </li>
          <li >
            <NavLink
              to="/admin/auths/logout"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <CiLogout className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Logout</h3>

            </NavLink>
          </li>
        </ul>
      </div>
      {/* me */}
      {/* order */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Order</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/orders"  
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <FaHornbill  className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Đơn hàng của bạn</h3>
            </NavLink>
          </li>
        </ul>
      </div>
      {/* me */}

      {/* Product */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Sản phẩm</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/products"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <IoBusiness className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Xem sản phẩm</h3>
            </NavLink>
          </li>
          <li >
            <NavLink
              to="/admin/products/create"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <MdOutlineAddHomeWork className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Thêm sản phẩm</h3>

            </NavLink>
          </li>
        </ul>
      </div>
      {/* sản phẩm */}
         {/* Category */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Danh mục</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/categories"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <IoBusiness className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Danh mục sản phẩm</h3>
            </NavLink>
          </li>
          <li >
            <NavLink
              to="/admin/categories/create"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <MdOutlineAddHomeWork className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Thêm danh mục sản phẩm</h3>

            </NavLink>
          </li>
        </ul>
      </div>
      {/* danh mục */}

      {/* Tài khoản */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Tài khoản</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/accounts"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <RiAccountCircleLine className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Quản lý Tài khoản</h3>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/accounts/create"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <IoPersonAddOutline className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Thêm mới tài khoản</h3>
            </NavLink>
          </li>
        </ul>
      </div>
      {/* Tài khoản */}


      {/* Quyền */}
      <div>
        <h2 className="text-md text-gray-500 my-3" >Chức Quyền</h2>
        <ul >
          <li>
            <NavLink
              to="/admin/roles"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <TiBusinessCard className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900">Quản lý quyền</h3>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/permissions"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <TbBrandAuth0 className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900" >Phân quyền</h3>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/roles/create"
              className={({ isActive }) => `group flex items-center gap-x-3 px-2 py-2 my-2 rounded-md cursor-pointer hover:bg-gray-200 transition-all duration-200 ${isActive ? "focus:bg-gray-200" : ""}`}
            >
              <SiFusionauth className="text-gray-900 text-xl group-hover:text-gray-900 transition-colors duration-200" />
              <h3 className="text-gray-900 text-md font-medium group-hover:text-gray-900" >Thêm quyền</h3>
            </NavLink>
          </li>
        </ul>
      </div>
      {/* Quyền */}
      {/* <div className="w-72 fixed bottom-0 left-0 z-999 p-6  border-t border-r border-gray-200 bg-white"></div> */}
    </div>
  )
}


export default SideBar;