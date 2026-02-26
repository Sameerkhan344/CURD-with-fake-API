import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "allproducts",
  initialState: {
    productsArray: [],
  },
  reducers: {
    setItnitalState: (state, action) => {
      state.productsArray = action.payload;
    },
    addProductToTop: (state, action) => {
      state.productsArray.unshift(action.payload);
    },
    updateProduct: (state, action) => {
      state.productsArray.findIndex((item) => item.id === action.payload.id);
    },
    deleteProduct: (state, action) => {
      const itemIdRemove = action.payload.id;
      state.productsArray = state.productsArray.filter(
        (prd) => prd.id !== itemIdRemove,
      );
    },
  },
});
export const { setItnitalState, addProductToTop, deleteProduct, updateProduct    } =
  productSlice.actions;
export default productSlice.reducer;
