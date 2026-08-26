import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import userListReducer from "./slices/userListSlice";
import userProfileReduer from "./slices/userProfileSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    userList: userListReducer,
    profile : userProfileReduer
  },
});
