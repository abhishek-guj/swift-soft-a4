import React from "react";
import { NavLink } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="container text-red-600">
      <div className="flex flex-col items-center justify-center w-screen gap-10">
        <div className="text-6xl">404 Error: Page Not Found</div>
        <button className="text-2xl border-red-500 border p-4 rounded-2xl hover:bg-red-500 hover:text-white">
          <NavLink to="/shop/products">{"<-"} Back To Products</NavLink>
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
