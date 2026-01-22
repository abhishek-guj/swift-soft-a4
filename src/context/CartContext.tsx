import React, {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
// import type { ProductContextType } from "../types/products";
// import useFetch from "../hooks/useFetch";

export const CartContext = React.createContext(null);

type cartProd = {
  id: number;
  title: string;
  category: string;
  price: number;
  qty: number;
};

const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // setting context values
  const [cart, setCart] = useState<cartProd[]>([]);
  const [cartCount, setCartCount] = useState(0);

  const addToCart = (pro) => {
    setCart([...cart, pro]);
  };

  const getProductCount = (id) => {
    if (cart.length == 0) return 0;
    const product: cartProd = cart.find((pro) => pro.id === id);
    if (!product) return 0;
    return product.qty;
  };

  const increment = (id) => {
    const product = cart.find((pro) => pro.id === id);
    if (!product) return;
    product.qty += 1;
    setCart([...cart, product]);
  };
  const decrement = (id) => {
    const newCart = []
    cart.map(pro=>{
      if(pro.id===id){
        pro.qty!==1&&newCart.push({...pro,qty:pro.qty-1})
      }
    })
  };

  useEffect(() => {
    const totalProducts: number = cart.reduce(
      (a, prod) => (a = a + prod.qty),
      0,
    )

    setCartCount(cart.length);
  }, [cart]);

  // setting context values theme and function

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        getProductCount,
        increment,
        decrement,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
