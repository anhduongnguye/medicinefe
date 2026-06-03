
import Layout from "../../layouts/client/Layout";
import ClientLayout from "../../layouts/client/ClientLayout";
import PrivateRoute from "../../PrivateRoute/client/PrivateRoute";


import Order from "../../pages/client/orders/Order"
import OrderDetail from "../../pages/client/orders/OrderDetail"

import Cart from "../../pages/client/carts/Cart"

import User from "../../pages/client/Users/User";
import UserEdit from "../../pages/client/Users/UserEdit";

import Register from "../../pages/client/Register";
import Login from "../../pages/client/Login";
import Logout from "../../pages/client/Logout";

import Checkout from "../../pages/client/Checkout";



import ChatBot from "../../pages/client/chatbots/ChatBot"

export const clientRoute = {
  path: "/client",
  element: <ClientLayout />,
  children: [
    {
      path: "auths",
      children: [
        {
          path: "login",
          element: <Login />
        },
        {
          path: "logout",
          element: <Logout />
        },
        {
          path: "register",
          element: <Register />
        }
      ]
    },
    {
      element: <PrivateRoute> <Layout /> </PrivateRoute>,
      children: [
        {
          path: "users",
          children: [
            {
              index: true,
              element: <User />
            },
            {
              path: "edit",
              element: <UserEdit />
            }
          ]
        },
        {
          path: "carts",
          element: <Cart />
        },
        {
          path: "chat-bots",
          element: <ChatBot />
        },
        {
          path: "checkouts",
          element: <Checkout />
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
            }
          ]
        },

      ]
    }
  ]
}