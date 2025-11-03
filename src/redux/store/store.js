import { configureStore } from "@reduxjs/toolkit";
import { productReducer } from "../reducers/ProductReducer";
import { userAuthReducer } from "../reducers/userAuthReducer";
import { userCartReducer } from "../reducers/userCartReducer";
import { sellerReducer } from "../reducers/SellerReducer";

export const store = configureStore({
  reducer: {
    productReducer,
    userAuthReducer,
    userCartReducer,
    sellerReducer,
  },
});
