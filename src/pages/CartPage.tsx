import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/products/ProductCard";

const CartPage = () => {
  const data = useSelector((state) => state.cart.items);

  console.log(data);

  if ((data.length === 0)) {
    return (
      <div className="p-6">
        <p className="mb-4">No products found</p>
      </div>
    );
  }

  {
  }
  return (
    <div className="flex flex-col flex-wrap h-fit w-screen items-center justify-center gap-2">
      <div className="text-3xl">cart</div>
      <div className="flex flex-wrap h-fit justify-center gap-2">
        {data &&
          data.map((prod) => {
            return <ProductCard key={prod.id} productData={prod} />;
          })}
      </div>
    </div>
  );
};

export default CartPage;
