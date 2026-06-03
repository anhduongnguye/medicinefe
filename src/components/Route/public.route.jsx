
import PublicLayout from "../../layouts/public/PublicLayout";
import CheckAuths from "../../PrivateRoute/public/CheckAuths"


import Home from "../../pages/public/Home"

import Product from "../../pages/public/products/Product";
import ProductDetail from "../../pages/public/products/ProductDetail";

import Category from "../../pages/public/categories/Category";
import CategoryDetail from "../../pages/public/categories/CategoryDetail";

import CategorySearch from "../../pages/public/categorySearchs/CategorySearch";


import Interested from "../../pages/public/interesteds/Interested";


export const publicRoute = {
  path: "/",
  element: <CheckAuths> <PublicLayout /> </CheckAuths>,
  children: [
    {
      index: true,
      element: <Home />
    },
    {
      path: "/products",
      children: [
        {
          index: true,
          element: <Product />
        },
        {
          path: ":id",
          element: <ProductDetail />
        }
      ]
    },
      {
      path: "/categorySearchs",
      children: [
        {
          index: true,
          element: <CategorySearch />
        },
      ]
    },
    {
      path: "/categories",
      children: [
        {
          index: true,
          element: <Category />
        },
        {
          path: ":id",
          element: <CategoryDetail />
        }
      ]
    },
    //   {
    //   path: "/interested",
    //   children: [
    //     {
    //       index: true,
    //       element: <Interested />
    //     }
    //   ]
    // },
  ]
}

