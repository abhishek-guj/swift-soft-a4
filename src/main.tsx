import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.tsx";
import ErrorPage from "./pages/ErrorPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import ProductsPage from "./pages/ProductsPage.tsx";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./api/queryClient.ts";

import { ToastContainer } from "react-toastify";
import ProductDetailsPage from "./pages/ProductDetailsPage.tsx";
import CustomizeDialog from "./components/products/CustomizeDialog.tsx";
import { store } from "./store/store.ts";

import { Provider } from "react-redux";
import ProductForm from "./components/products/ProductForm.tsx";
import CartPage from "./pages/CartPage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "shop",
        children: [
          { path: "products", element: <ProductsPage /> },
          {
            path: "products/:productId",
            element: <ProductDetailsPage />,
            children: [
              {
                path: "customize",
                element: <CustomizeDialog />,
              },
            ],
          },
          { path: "cart", element: <CartPage /> },
        ],
      },
      { path: "about", element: <AboutPage /> },
    ],
  },
  { path: "*", element: <ErrorPage /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <ToastContainer />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
