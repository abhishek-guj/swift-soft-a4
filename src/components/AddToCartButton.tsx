import React from "react";
import useCart from "../hooks/useCart";

const AddToCartButton = ({ productData }) => {
  const { addToCart, getProductCount, increment,decrement } = useCart();
  const qty = getProductCount(productData.id);
  const handleAddToCart = () => {
    addToCart({
      id: productData.id,
      title: productData.title,
      category: productData.category,
      price: productData.price,
      qty: 1,
    });
  };
  const handleIncrement=()=>{
    increment(productData.id)
  }
  const handleDecrement=()=>{
    decrement(productData.id)
  }
  return (
    <>
      {qty == 0 ? (
        <div
          onClick={handleAddToCart}
          className="rounded-none text-white bg-black p-1"
        >
          Add to Cart
        </div>
      ) : (
        <div className="flex gap-1 justify-center">
          qty:
          <div onClick={handleIncrement} className="p-3 w-3 h-3 bg-black text-white flex items-center justify-center">
            +
          </div>
          <div>{qty}</div>
          <div onClick={handleDecrement} className="p-3 w-3 h-3 bg-black text-white flex items-center justify-center">
            -
          </div>
        </div>
      )}
    </>
  );
};

export default AddToCartButton;
