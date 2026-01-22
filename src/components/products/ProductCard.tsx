const ProductCard = ({ productData }) => {
  return (
    <div className="rounded-md border p-4 w-48 text-sm justify-start">
      <div className="truncate dark:text-red-600">{productData.title}</div>
      <div className="flex justify-between items-center">
        <div>{productData.category}</div>
        <div className="text-xs items-center">Rs. {productData.price}</div>
      </div>
      <div className="">{productData.stock}</div>
      {/* <AddToCartButton productData={productData}/> */}
      <div className="bg-black text-white">Add to Cart</div>
    </div>
  );
};

export default ProductCard;
