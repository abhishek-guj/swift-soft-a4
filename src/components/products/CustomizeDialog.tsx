import React from "react";
import { FaShoppingBag } from "react-icons/fa";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { useDispatch } from "react-redux";
import { cartActions } from "../../store/cart/cartSlice";

const CustomizeDialog = () => {
  const { data } = useOutletContext();
  const navigate = useNavigate();

  const DEFAULT_FORM = {
    title: "",
    category: "",
    description: "",
    price: 0,
    stock: 0,
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    // defaultValues: DEFAULT_FORM
    defaultValues: data,
  });

  const dispatch = useDispatch();
  const onSubmit = (formData) => {
    const newData = { ...data, ...formData };
    console.log(data, formData, newData);
    dispatch(cartActions.addToCart(newData));
    navigate("/shop/cart");
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="bg-red-500 flex justify-center items-center">
      <div
        onClick={handleCancel}
        className="absolute bg-[rgba(0,0,0,0.7)] w-screen h-screen bottom-0 left-0 flex justify-center items-center"
      ></div>
      <section className="absolute w-fit h-fit top-1/6 left-1/3">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="py-5 border rounded-2xl  bg-white"
        >
          <div className="mx-auto px-5 ">
            <h2 className="pt-3 text-2xl font-bold">{data.title}</h2>
            <div className="py-4 flex flex-col gap-4">
              <div className="flex flex-col items-start gap-1 ">
                <label>Product Category:</label>
                {/* <input className='border border-gray-400 w-full p-1' {...register('category')} placeholder="Product Category" /> */}

                <input
                  className="border border-gray-400 w-full p-1"
                  {...register("category", {
                    required: "Please enter category.",
                  })}
                  type="text"
                  placeholder="Category"
                />
                {errors.category && (
                  <p className="text-red-500">{errors.category.message}</p>
                )}
              </div>
              <div className="flex flex-col items-start gap-1 ">
                <label>Product Description:</label>
                <textarea
                  className="border border-gray-400 w-full p-1"
                  {...register("description", {
                    required: "Please enter Descritption.",
                  })}
                  placeholder="Product Description"
                />
                {errors.description && (
                  <p className="text-red-500">{errors.description.message}</p>
                )}
              </div>
              <div className="flex flex-col items-start gap-1 ">
                <label>Price:</label>
                <input
                  className="border border-gray-400 w-full p-1"
                  {...register("price", {
                    valueAsNumber: true,
                    required: "Please enter price.",
                  })}
                  type="text"
                  placeholder="Price"
                />
                {errors.price && (
                  <p className="text-red-500">{errors.price.message}</p>
                )}
              </div>
              <div className="flex flex-col items-start gap-1 ">
                <label>Stock:</label>
                <input
                  className="border border-gray-400 w-full p-1"
                  {...register("stock", {
                    valueAsNumber: true,
                    required: "Please enter price.",
                  })}
                  type="number"
                  placeholder="Stock"
                />
                {errors.stock && (
                  <p className="text-red-500">{errors.stock.message}</p>
                )}
              </div>
            </div>
            <div className="mt-7 flex flex-col items-center gap-2">
              <input
                type="submit"
                className="flex h-12 w-1/3 items-center justify-center bg-violet-900 text-white duration-100 hover:bg-blue-800 px-4 w-fit"
                value="Add to cart"
              />
              {/* <FaShoppingBag className="mx-2" />
                <span className="mr-2">Add to cart</span> */}
            </div>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CustomizeDialog;
