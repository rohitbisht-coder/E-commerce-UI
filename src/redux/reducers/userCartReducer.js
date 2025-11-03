import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const INTIAL_STATE = { cart: [], order: [], totalPrice: 0, loading: false };

export const addToCart = createAsyncThunk(
  "add/product",
  async (arg, thunkApi) => {
    const response = await fetch(`http://localhost:5100/api/cart/addToCart`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId: arg }),
    });
    return response.json();
  }
);

export const getCartAllProducts = createAsyncThunk(
  "get/cartProducts",
  async (arg, thunkApi) => {
    const response = await fetch(`http://localhost:5100/api/cart/cart-items`, {
      credentials: "include",
    });
    return response.json();
  }
);

export const updateQuantity = createAsyncThunk(
  "update/productQuantity",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/cart/updateQuantity`,
      {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          productId: arg.productId,
          quantity: arg.quantity,
        }),
      }
    );
    return response.json();
  }
);

export const removeProductFromCart = createAsyncThunk(
  "delete/product",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/cart/removeProductFromCart`,
      {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ productId: arg }),
      }
    );
    return response.json();
  }
);

export const totalCalculate = createAsyncThunk(
  "total/cal",
  async (arg, thunkApi) => {
    const response = await fetch(`http://localhost:5100/api/cart/cart-items`, {
      credentials: "include",
    });
    return response.json();
  }
);

export const makeOrder = createAsyncThunk(
  "add/order",
  async (arg, thunkApi) => {
    const response = await fetch(`http://localhost:5100/api/orders/addOrder`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ totalBill: arg }),
    });
    return response.json();
  }
);

export const gettAllOrder = createAsyncThunk(
  "get/orders",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/orders/getAllOrder`,
      {
        credentials: "include",
      }
    );
    return response.json();
  }
);

const userCartSlice = createSlice({
  name: "product",
  initialState: INTIAL_STATE,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(addToCart.rejected, (state, action) => {})
      .addCase(addToCart.fulfilled, (state, action) => {
        toast.success(action.payload.msg);
      })
      .addCase(getCartAllProducts.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getCartAllProducts.rejected, (state, action) => {})
      .addCase(getCartAllProducts.fulfilled, (state, action) => {
        state.cart = action.payload.res;
        state.loading = false;
      })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        toast.success(action.payload.msg);
      })
      .addCase(removeProductFromCart.rejected, (state, action) => {})
      .addCase(removeProductFromCart.fulfilled, (state, action) => {
        toast.success(action.payload.msg);
      })
      .addCase(totalCalculate.rejected, (state, action) => {})
      .addCase(totalCalculate.fulfilled, (state, action) => {
        state.totalPrice = action.payload.res.reduce(
          (accumulator, currentValue) =>
            accumulator +
            Math.floor(currentValue.product.price) * currentValue.quantity,
          0
        );
      })
      .addCase(makeOrder.fulfilled, (state, action) => {
        toast.success("Order Placed Successfully");
      })
      .addCase(gettAllOrder.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(gettAllOrder.fulfilled, (state, action) => {
        state.order = action.payload.res;
        state.loading = false;
      });
  },
});

export const userCartReducer = userCartSlice.reducer;

export const categoryProduct = (state) => state.productReducer.categoryProduct;
export const loading = (state) => state.userCartReducer.loading;
export const cart = (state) => state.userCartReducer.cart;
export const totalPrice = (state) => state.userCartReducer.totalPrice;
export const totalOrder = (state) => state.userCartReducer.order;
