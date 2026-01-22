import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import ThemeProvider from "./context/ThemeContext.tsx";
import ProductProvider from "./context/ProductContext.tsx";
import CartProvider from "./context/CartContext.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.tsx";
import ErrorPage from "./pages/ErrorPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import ProductsPage from "./pages/ProductsPage.tsx";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./api/queryClient.ts";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "shop",
        children: [
          { path: "products", element: <ProductsPage /> },
          { path: "products/:productId", element: <App /> },
          { path: "products/:productId/customize", element: <App /> },
          { path: "cart", element: <App /> },
        ],
      },
      { path: "about", element: <AboutPage /> },
    ],
  },
  // { path: "*", element: <ErrorPage /> },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
