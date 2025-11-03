import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const INTIAL_STATE = { loading: false, sellingProducts: [] };

export const addSellProduct = createAsyncThunk(
  "add/sellingProduct",
  async (arg) => {
    const response = await fetch(
      `http://localhost:5100/api/product/addProduct`,
      {
        method: "POST",
        credentials: "include",
        body: arg,
      }
    );
    return response.json();
  }
);

export const getSellerProduct = createAsyncThunk(
  "get/sellerProduct",
  async (arg) => {
    const response = await fetch(
      `http://localhost:5100/api/product/getSelling-products`,
      {
        method: "GET",
        credentials: "include",
      }
    );
    return response.json();
  }
);

export const deleteSellerProduct = createAsyncThunk(
  "delete/sellerProduct",
  async (arg) => {
    const response = await fetch(
      `http://localhost:5100/api/product/removeProduct`,
      {
        method: "DELETE",
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ ProductId: arg }),
      }
    );
    return response.json();
  }
);

export const updateProduct = createAsyncThunk(
  "update/sellingProduct",
  async (arg) => {
    const response = await fetch(
      `http://localhost:5100/api/product/updateProduct`,
      {
        method: "PUT",
        credentials: "include",
        body: arg,
      }
    );
    return response.json();
  }
);

const sellerSlice = createSlice({
  name: "seller",
  initialState: INTIAL_STATE,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(addSellProduct.fulfilled, (state, action) => {
        toast.success(action.payload.msg);
      })
      .addCase(getSellerProduct.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getSellerProduct.rejected, (state, action) => {
        toast.error("Somthing went wrong");
        state.loading = false;
      })
      .addCase(getSellerProduct.fulfilled, (state, action) => {
        state.sellingProducts = action.payload.res;
        state.loading = false;
      })
      .addCase(deleteSellerProduct.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(deleteSellerProduct.rejected, (state, action) => {
        toast.error("Somthing went wrong");
        state.loading = false;
      })
      .addCase(deleteSellerProduct.fulfilled, (state, action) => {
        toast.success("Product Deleted Successfully");
        state.loading = false;
      })
      .addCase(updateProduct.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        toast.error("Somthing went wrong");
        state.loading = false;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        toast.success("Product Updated Successfully");
        state.loading = false;
      });
  },
});

export const sellerReducer = sellerSlice.reducer;
export const loading = (state) => state.sellerReducer.loading;
export const sellingProducts = (state) => state.sellerReducer.sellingProducts;
