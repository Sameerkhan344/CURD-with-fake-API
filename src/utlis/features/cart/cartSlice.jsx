import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    //add product in cart
    additem: (state, action) => {
      state.items.push(action.payload);
    },
    //remove product from cart
    removeItem: (state, action) => {
      const itemIdRemove = action.payload.id; //here we are getting  "id" of the target card.
      state.items = state.items.filter((item) => item.id !== itemIdRemove);
    },
  },
});
export const { additem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
