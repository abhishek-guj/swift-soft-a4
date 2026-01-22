import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import useCart from "../hooks/useCart";

const CartButton = () => {
  const {cartCount} = useCart()
  return (
    <div className="flex justify-center items-center gap-4 p-4 relative">
      <div className="flex justify-center items-center">
        <FaShoppingCart className="w-5 h-5" />
      </div>
      <div className="absolute top-1.5 right-2 bg-red-600 text-white font-bold rounded-full h-4 w-4 flex items-center justify-center">
        <span>{cartCount}</span>
      </div>
    </div>
  );
};

export default CartButton;
