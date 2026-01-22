import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const exist = state.items.find((item) => item.id === action.payload.id);
      console.log("exist", typeof state.items, state.items);
      if (exist) {
        exist.qty += 1;
      } else {
        state.items.push({ ...action.payload, qty: 1 });
      }
      state.totalQuantity += 1;
      state.totalPrice += action.payload.price;
    },
    incrementQty(state, action) {
      const exist = state.items.find((item) => item.id === action.payload.id);
      if (!exist) return;
      exist.qty += 1;
      state.totalQuantity += 1;
      state.totalPrice += exist.price;
    },
    decrementQty(state, action) {
      const exist = state.items.find((item) => item.id === action.payload.id);
      if (!exist) return;
      exist.qty -= 1;
      state.totalQuantity -= 1;
      state.totalPrice -= exist.price;

      if (exist.qty <= 0) {
        state.items == state.items.filter((item) => item.id !== exist.id);
      }
    },
  },
});

export const cartReducer = cartSlice.reducer;
export const cartActions = cartSlice.actions;
