import React from "react";
import { useProducts } from "../queries/ProductQueries";

const ProductsPage = () => {
  const { data, isLoading, error } = useProducts();


  

  if (isLoading) {
    return <div className="p-6">Loading products...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">Error: {error.message}</div>;
  }

  if (!data) {
    return (
      <div className="p-6">
        <p className="mb-4">No products found</p>
      </div>
    );
  }

  return <div>ProductsPage</div>;
};

export default ProductsPage;
