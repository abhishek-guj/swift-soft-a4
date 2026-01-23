import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {

      console.log("exist", action.payload);
      const exist = state.items.find((item) => item.id === action.payload.id);
      if (exist) {
        exist.qty += 1;
      } else {
        console.log("push")
        state.items.push({ ...action.payload, qty: 1 });
      }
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
