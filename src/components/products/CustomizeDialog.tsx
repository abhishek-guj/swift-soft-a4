import React from "react";
import { FaShoppingBag } from "react-icons/fa";
import { useOutletContext } from "react-router-dom";

const CustomizeDialog = () => {
  const { data } = useOutletContext();
  console.log(data);
  return (
    <div className="border absolute bg-[rgba(0,0,0,0.7)] w-full h-full top-0 left-0 flex justify-center items-center">
      <section className="py-5 border rounded-2xl w-80 bg-white">
        <div className="mx-auto px-5 ">
          <h2 className="pt-3 text-2xl font-bold">{data.title}</h2>
          <div className="flex w-full justify-center items-center gap-4">
            <span>Colors: </span>
            {data.colors.map((c, idx) => {
              return (
                <div
                  key={idx}
                  className={`w-4 h-4 border ${c === "red" ? "bg-red-600" : c == "green" ? "bg-green-600" : "bg-blue-600"}`}
                ></div>
              );
            })}
          </div>
          <div className="mt-7 flex flex-col items-center gap-2">
            <button className="flex h-12 w-1/3 items-center justify-center bg-violet-900 text-white duration-100 hover:bg-blue-800 px-4 w-fit">
              <FaShoppingBag className="mx-2" />
              <span className="mr-2">Add to cart</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CustomizeDialog;
