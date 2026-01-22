import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
      {/* all the pages will load in here in place of outlet */}
      <Outlet />
    </div>
  );
};

export default MainLayout;
