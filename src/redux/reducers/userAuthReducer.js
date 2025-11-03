import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const INTIAL_STATE = {
  isLogin: false,
  userType: undefined,
  loading: false,
  error: null,
  success: false,
};

export const register = createAsyncThunk("auth/register", async (payload) => {
  try {
    const response = await fetch("http://localhost:5100/api/user/signup", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ data: payload }),
    });
    return response.json();
  } catch (err) {}
});
export const login = createAsyncThunk("auth/login", async (payload) => {
  const response = await fetch("http://localhost:5100/api/user/signin", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ data: payload }),
  });
  return response.json();
});

export const getLoginUser = createAsyncThunk(
  "auth/getAuth",
  async (payload) => {
    const response = await fetch("http://localhost:5100/api/user/getAuth", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      credentials: "include",
    });
    return response.json();
  }
);

export const logOutUser = createAsyncThunk("auth/logOut", async (payload) => {
  const response = await fetch("http://localhost:5100/api/user/logout", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    credentials: "include",
  });
  return response.json();
});

const userAuthSlice = createSlice({
  name: "auth",
  initialState: INTIAL_STATE,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(register.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        toast.error(
          "Something Went Wrong Or May Be This Email Already exist..... Try Again"
        );
      })
      .addCase(register.fulfilled, (state, action) => {
        toast.success(action.payload.msg + " ! please login");
      })
      .addCase(login.rejected, (state, action) => {
        toast.error("Invalid Data");
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLogin = true;
        state.loading = false;
        state.userType = action.payload.userType;
        toast.success("Login Successfully");
      })
      .addCase(getLoginUser.rejected, (state, action) => {
        state.loading = false;
      })
      .addCase(getLoginUser.fulfilled, (state, action) => {
        if (action.payload) {
          state.loading = false;
          state.isLogin = true;
          state.userType = action.payload.userType;
        }
      })
      .addCase(logOutUser.fulfilled, (state, action) => {
        state.isLogin = false;
        state.loading = false;
        state.userType = undefined;
        toast.success("Logout Successfully");
      });
  },
});

export const userAuthReducer = userAuthSlice.reducer;
export const isLoggedIn = (state) => state.userAuthReducer.isLogin;
export const success = (state) => state.userAuthReducer.success;
export const userType = (state) => state.userAuthReducer.userType;
export const loading = (state) => state.userAuthReducer.loading;
