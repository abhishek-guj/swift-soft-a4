import React from "react";
import { useProduct } from "../queries/ProductQueries";
import { useParams } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { data, isLoading, error } = useProduct(productId);

  if (isLoading) {
    return (
      <div className="p-6 text-3xl font-black flex justify-center w-screen">
        Loading product Details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-red-500 text-3xl font-black flex justify-center w-screen">
        Error: {error.message}
      </div>
    );
  }

  console.log(data);
  return (
    <main className="container h-screen pt-20 flex flex-col items-center w-screen">
      <div className="text-4xl font-bold mb-40">Product Details</div>
      <section className="py-5 border rounded-2xl">
        <div className="mx-auto px-5 ">
          <h2 className="pt-3 text-2xl font-bold">{data.title}</h2>
          <p className="font-bold">
            Cathegory: <span className="font-normal">{data.category}</span>
          </p>
          <p className="mt-4 text-4xl font-bold text-violet-900">
            ${data.price}{" "}
          </p>
          {/* <div className="mt-6">
            <p className="pb-2 text-xs text-gray-500">Quantity</p>
            <div className="flex">
              <button className={`${plusMinuceButton}`}>−</button>
              <div className="flex h-8 w-8 cursor-text items-center justify-center border-t border-b active:ring-gray-500">
                1
              </div>
              <button className={`${plusMinuceButton}`}> +</button>
            </div> */}

          <div className="mt-7 flex flex-row items-center gap-6">
            <button className="flex h-12 w-1/3 items-center justify-center bg-violet-900 text-white duration-100 hover:bg-blue-800 px-4 w-fit">
              <FaShoppingBag className="mx-2" />
              <span className="mr-2">
                Add to cart
                </span>
            </button>
            {/* <button className="flex h-12 w-1/3 items-center justify-center bg-amber-400 duration-100 hover:bg-yellow-300">
              <AiOutlineHeart className="mx-2" />
              Wishlist
            </button> */}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetailsPage;
