import { Outlet, useNavigate, useParams } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
import { useProduct } from "../../queries/ProductQueries";

const ProductDetail = () => {
  const { productId } = useParams();
  const { data, isLoading, error } = useProduct(productId);

  // nothing to customize from api so therefore.
  // const data = { ...rawData, colors: ["red", "green", "blue"] };

  // nothing to customize from api so therefore.

  const navigate = useNavigate();
  const dumy = {
    name: "asja",
  };

  const handleDialog = () => {
    navigate("customize");
  };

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
  console.log(data)
  return (
    <>
      <div className="text-4xl font-bold mb-40">Product Details</div>
      <section className="py-5 border rounded-2xl w-80">
        <div className="mx-auto px-5 ">
          <h2 className="pt-3 text-2xl font-bold">{data.title}</h2>
          <p className="font-bold">
            Brand: <span className="font-normal">{data.brand}</span>
          </p>
          <p className="font-bold">
            Cathegory: <span className="font-normal">{data.category}</span>
          </p>
          <p className="font-bold">
            SKU: <span className="font-normal">{data.sku}</span>
          </p>
          <p className="mt-4 text-4xl font-bold text-violet-900">
            ${data.price}{" "}
          </p>
          <p className="pt-5 text-sm leading-5 text-gray-500">
            {data.description}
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
          {/* <div className="flex w-full justify-center items-center gap-4">
            <span>Colors: </span>
            {data.colors.map((c,idx) => {
              return (
                <div
                key={idx}
                  className={`w-4 h-4 border ${c === "red" ? "bg-red-600" : c == "green" ? "bg-green-600" : "bg-blue-600"}`}
                ></div>
              );
            })}
          </div> */}
          <div className="mt-7 flex flex-col items-center gap-2">
            <button className="flex h-12 w-1/3 items-center justify-center bg-violet-900 text-white duration-100 hover:bg-blue-800 px-4 w-fit">
              <FaShoppingBag className="mx-2" />
              <span className="mr-2">Add to cart</span>
            </button>
            <button
              onClick={handleDialog}
              className="flex h-12 w-1/3 items-center justify-center bg-violet-900 text-white duration-100 hover:bg-blue-800 px-4 w-fit"
            >
              <span className="mr-2">Custimize</span>
            </button>
          </div>
        </div>
      </section>
      <Outlet context={{ data: data }} />
    </>
  );
};

export default ProductDetail;
