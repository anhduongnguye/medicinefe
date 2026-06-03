import AdminLayout from "../../layouts/admin/AdminLayout";
import DashBoard from "../../pages/admins/DashBoard";
import Login from "../../pages/admins/Login";
import Logout from "../../pages/admins/Logout";

import Account from "../../pages/admins/Accounts/Account";
import AccountCreate from "../../pages/admins/Accounts/AccountCreate";
import AccountEdit from "../../pages/admins/Accounts/AccountEdit";
import AccountDetail from "../../pages/admins/Accounts/AccountDetail";

import Role from "../../pages/admins/Roles/Role";
import RoleCreate from "../../pages/admins/Roles/RoleCreate";
import Permission from "../../pages/admins/Permission";
import RoleDetail from "../../pages/admins/Roles/RoleDetail";
import RoleEdit from "../../pages/admins/Roles/RoleEdit";


import Product from "../../pages/admins/products/Product";
import ProductCreate from "../../pages/admins/products/ProductCreate";
import ProductDetail from "../../pages/admins/products/ProductDetail";
import ProductEdit from "../../pages/admins/products/ProductEdit";


import Order from "../../pages/admins/orders/Order";
import  OrderDetail from "../../pages/admins/orders/OrderDetail";



import Category from "../../pages/admins/categories/Category";
import CategoryCreate from "../../pages/admins/categories/CategoryCreate";
import CategoryDetail from "../../pages/admins/categories/CategoryDetail";
import CategoryEdit from "../../pages/admins/categories/CategoryEdit";




import PrivateRoute from "../../PrivateRoute/admin/PrivateRoute";

import Information from "../../pages/admins/Mes/Information";
import InformationEdit from "../../pages/admins/Mes/InformationEdit";








export const adminRoute = {
  path: "/admin",
  children: [
    {
      path: "auths",
      children: [
        {
          path: "login",
          element: <Login/>
        },
        {
          path: "logout",
          element: <Logout /> 
        }
      ]
    },
    {
      element: <PrivateRoute> <AdminLayout /> </PrivateRoute>,
      children: [
        {
          path: "dashboard",
          element: <DashBoard />
        },
        {
          path: "mes",
          children: [
            {
              path: "information",
              element: <Information />
            },
            {
              path: "edit",
              element: <InformationEdit/>
            }
          ]
        },
        {
          path: "accounts",
          children: [
            {
              index: true,
              element: <Account />
            },
            {
              path: "create",
              element: <AccountCreate />
            },
            {
              path: ":id",
              element: <AccountDetail />
            },
            {
              path: "edit/:id",
              element: <AccountEdit />
            }
          ]
        },
        {
          path: "products",
          children: [
            {
              index: true,
              element: <Product />
            },
            {
              path: "create",
              element: <ProductCreate />
            },
            {
              path: ":id",
              element: <ProductDetail />
            },
            {
              path: "edit/:id",
              element: <ProductEdit />
            }
          ]
        },
        {
          path: "orders",
          children: [
            {
              index: true,
              element: <Order />
            },
            {
              path: ":id",
              element: <OrderDetail />
            },

          ]
        },
        ,
          {
          path: "categories",
          children: [
            {
              index: true,
              element: <Category />
            },
            {
              path: "create",
              element: <CategoryCreate />
            },
            {
              path: ":id",
              element: <CategoryDetail />
            },
            {
              path: "edit/:id",
              element: <CategoryEdit />
            }
          ]
        },
        {
          path: "roles",
          children: [
            {
              index: true,
              element: <Role />
            },
            {
              path: "create",
              element: <RoleCreate />
            },
            {
              path: ":id",
              element: <RoleDetail />
            },
            {
              path: "edit/:id",
              element: <RoleEdit />
            }
          ]
        },
        {
          path: "permissions",
          element: <Permission />
        }
      ]
    }
  ]
}