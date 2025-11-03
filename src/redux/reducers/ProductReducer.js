import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const INTIAL_STATE = {
  categoryProduct: [],
  allProducts: [],
  singleProduct: null,
  loading: null,
  error: null,
};

export const getCategoryProduct = createAsyncThunk(
  "get/cateProduct",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/product/getFilter-products/${arg}`
    );
    return response.json();
  }
);

export const getAllProducts = createAsyncThunk(
  "get/allProducts",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/product/getAllProducts`
    );
    return response.json();
  }
);

export const getSingleProducts = createAsyncThunk(
  "get/getSingleProduct",
  async (arg, thunkApi) => {
    const response = await fetch(
      `http://localhost:5100/api/product/getSingleProduct/${arg}`
    );
    return response.json();
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: INTIAL_STATE,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getCategoryProduct.pending, (state, action) => {
        state.loading = true;
      }) 
      .addCase(getCategoryProduct.rejected, (state, action) => {
        state.error = "Something went wrong from our side";
      })
      .addCase(getCategoryProduct.fulfilled, (state, action) => {
        state.categoryProduct = action.payload.res;
        state.loading = false;
      })
      .addCase(getAllProducts.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.error = "Something went wrong from our side";
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.allProducts = action.payload.res;
        state.loading = false;
      })
      .addCase(getSingleProducts.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getSingleProducts.rejected, (state, action) => {
        state.error = "Something went wrong from our side";
      })
      .addCase(getSingleProducts.fulfilled, (state, action) => {
        state.singleProduct = action.payload.res;
        state.loading = false;
      });
  },
});

export const productReducer = productSlice.reducer;

export const categoryProduct = (state) => state.productReducer.categoryProduct;
export const loading = (state) => state.productReducer.loading;
export const allProducts = (state) => state.productReducer.allProducts;
export const singleProduct = (state) => state.productReducer.singleProduct;
