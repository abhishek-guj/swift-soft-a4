import { NavLink } from "react-router-dom";

const ProductCard = ({ productData }) => {
  const BASE_PRODUCT_DETAIL = "/shop/products"
  return (
    <div className="rounded-md border p-4 w-48 text-sm justify-start">
      <div className="truncate dark:text-red-600">{productData.title}</div>
      <div className="flex justify-between items-center">
        <div>{productData.category}</div>
        <div className="text-xs items-center">Rs. {productData.price}</div>
      </div>
      <div className="">{productData.stock}</div>
      <button className="font-semibold text-white bg-black p-1 items-center justify-center flex my-2 w-full hover:bg-gray-400 hover:text-black">
        <NavLink to={`${BASE_PRODUCT_DETAIL}/${productData.id}`}>Details</NavLink>
      </button>
      {/* <AddToCartButton productData={productData}/> */}
      <button className="font-semibold text-white bg-black p-1 items-center justify-center flex my-2 w-full hover:bg-gray-400 hover:text-black">
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
