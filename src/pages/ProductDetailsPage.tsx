import { Outlet } from "react-router-dom";
import ProductDetail from "../components/products/ProductDetail";

const ProductDetailsPage = () => {
  
  return (
    <main className="container h-screen pt-20 flex flex-col items-center w-screen">
      <ProductDetail />
    </main>
  );
};

export default ProductDetailsPage;
