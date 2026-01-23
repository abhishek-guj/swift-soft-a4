import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectItems, selectQty } from "../../store/cart/cartSelectors";
import { cartActions } from "../../store/cart/cartSlice";

const AddToCartButton = ({ productData }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      cartActions.addToCart({
        id: productData.id,
        title: productData.title,
        price: productData.price,
        brand: productData.brand,
        category: productData.category,
        sku: productData.sku,
        description: productData.description,
      }),
    );
  };
  // const handleIncrement = useCallback(
  //   () => {
  //     dispatch(cartActions.incrementQty({ id: productData.id }));
  //   },
  //   [dispatch,
  //   productData.id],
  // );
  const handleIncrement = () => {
    dispatch(cartActions.incrementQty({ id: productData.id }));
  };
  const handleDecrement = () => {
    dispatch(cartActions.decrementQty({ id: productData.id }));
  };

  const data = useSelector((state) => state.cart.items);

  const qty = useSelector((state) => selectQty(state, productData.id));

  console.log(qty);
  return (
    <>
      {qty == 0 ? (
        <div
          onClick={handleAddToCart}
          className="rounded-none text-white bg-black p-1"
        >
          Add to Cart
        </div>
      ) : (
        <div className="flex gap-1 justify-center">
          qty:
          <div
            onClick={handleIncrement}
            className="p-3 w-3 h-3 bg-black text-white flex items-center justify-center"
          >
            +
          </div>
          <div>{qty}</div>
          <div
            onClick={handleDecrement}
            className="p-3 w-3 h-3 bg-black text-white flex items-center justify-center"
          >
            -
          </div>
        </div>
      )}
    </>
  );
};

export default React.memo(AddToCartButton);
