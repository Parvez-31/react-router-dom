import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/auth/Login";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
const Products = React.lazy(() => import("../pages/Products"));
// import Products from "../pages/Products";
import NotFound from "../pages/NotFound";
import Wrapper from "../layout/Wrapper";
import Register from "../pages/auth/Register";
import ProductsById from "../pages/ProductsById";
import ErrorBoundry from "../components/ErrorBoundry";

const Routes = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <Wrapper />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
        errorElement: <ErrorBoundry />,
      },
      {
        path: "products",
        element: (
          <Suspense fallback={<p>Loading-suspanse...</p>}>
            <Products />
          </Suspense>
        ),
      },
      {
        path: "products/:id",
        element: <ProductsById />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default Routes;
