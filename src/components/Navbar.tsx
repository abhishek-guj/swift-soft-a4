import React, { useContext } from "react";
import { IoIosNotifications } from "react-icons/io";
import { RiAccountCircleFill } from "react-icons/ri";
import useTheme from "../hooks/useTheme";
import { FaSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa";
import CartButton from "./CartButton";
import { NavLink } from "react-router-dom";

const navs = [
  { to: "products", name: "Products" },
  { to: "cart", name: "Cart" },
  { to: "about", name: "About" },
];

const Navbar = () => {
  return (
    <nav className="h-10 fixed top-0 flex justify-between w-full bg-black text-white z-50 dark:text-white dark:bg-gray-800 px-8">
      <div className="flex items-center">
        <div className="w-40 font-black text-3xl dark:text-white">SWIFT</div>
      </div>
      <div className="flex justify-center items-center gap-4 p-4">
        {/* <CartButton /> */}
        {navs.map((nav, idx) => {
          return (
            <NavLink key={idx} to={nav.to} className="px-2 text-white ">
              {nav.name}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
