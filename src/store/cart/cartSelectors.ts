import { createSelector } from "@reduxjs/toolkit";

export const selectCart = (state) => state.cart;

export const selectItems = createSelector([selectCart], (cart) => cart.items);

export const selectQty = createSelector(
  [selectCart, (state, id) => id],
  (cart, id) => {
    const item = cart.items.find((item) => item.id === id);
    return item ? item.qty : 0;
  },
);

export const selectTotalQty = createSelector(
  [selectCart, (state, id) => id],
  (cart, id) => {
    const item = cart.items.find((item) => item.id === id);
    return item ? item.qty : 0;
  },
);
