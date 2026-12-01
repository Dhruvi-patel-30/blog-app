import { createSlice } from "@reduxjs/toolkit";
import authServices from "../../services/authService";

const initialState = {
  user: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
  token: localStorage.getItem("token") || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart: (state) => {
      state.isLoading = true;
      state.isError = false;
      state.isSuccess = false;
      state.message = "";
    },
    sendOtpSuccess: (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;

      state.message = "OTP send Successfully";
    },
    signUpSuccess: (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      state.message = "Registration Successfully";
      state.user = action.payload?.user || null;
    },
    resetPasswordSuccess: (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      state.message = "password updated Successfully";
      state.user = action.payload?.user || null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.isError = false;
      state.message = "Login Successfully";
      state.user = action.payload?.user || null;
    },
    authError: (state, action) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = true;
      state.message = action.payload || "something went wrong";
    },
    resetState: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = "";
      state.token = ""
    },
    setToken: (state, action) => {
      state.token = action.payload;
      localStorage.setItem("token", action.payload);
    },
  },
});

export const {
  authStart,
  sendOtpSuccess,
  signUpSuccess,
  authError,
  loginSuccess,
  resetPasswordSuccess,
  resetState,
  setToken,
} = authSlice.actions;

export default authSlice.reducer;
