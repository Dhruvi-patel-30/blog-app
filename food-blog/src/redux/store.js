import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import userProfileReducer from "./slices/userProfileSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: userProfileReducer,
    // blog: blogReducer,
  },
});
