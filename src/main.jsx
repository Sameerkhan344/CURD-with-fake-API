import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./components/Header.jsx";
import Contact from "./components/Contact.jsx";
import About from "./components/About.jsx";
import Cart from "./components/Cart.jsx";
import AppLayout from "./components/AppLayout.jsx";
import AddProduct from "./components/AddProduct.jsx";
import AllProducts from "./components/AllProducts.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import ProductUpdate from "./components/ProductUpdate.jsx";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "/add-product",
        element: <AddProduct />,
      },
      {
        path: "/all-products",
        element: <AllProducts />,
      },
      {
        path: "/products/update/:id",
        element: <ProductUpdate />,
      },
      {
        path: "/products/:id",
        element: <ProductDetails />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={appRouter} />,
);
