import { toast } from "react-toastify";
import { useProducts } from "../../queries/ProductQueries";
import ProductCard from "./ProductCard";
import { selectTotalQty } from "../../store/cart/cartSelectors";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

export const ProductList = () => {
  const { data, isLoading, error } = useProducts();


  
  const ttl = useSelector(state=>selectTotalQty(state,1));
  console.log(ttl);



  if (isLoading) {
    return (
      <div className="p-6 text-3xl font-black flex justify-center w-screen">
        Loading products...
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

  if (!data.products.length === 0) {
    return (
      <div className="p-6">
        <p className="mb-4">No products found</p>
      </div>
    );
  }



  return (
    <div className="flex flex-wrap h-fit justify-center gap-2">
      {console.log(data)}
    <div className="flex flex-wrap h-fit justify-center gap-2">
      {data &&
        data.products.map((prod) => {
          return <ProductCard key={prod.id} productData={prod} />;
        })}
    </div>
        <Outlet context={data}/>
    </div>
  );
};
