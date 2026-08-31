import { createSlice } from "@reduxjs/toolkit";
import userListServices from "../../services/userListService";

const initialState = {
  userList: "",
  token: localStorage.getItem("token") || null,
};

const userListSlice = createSlice({
  name: "userList",
  initialState,
  reducers: {
    fetchUserSuccess: (state, action) => {
      state.userList = action.payload;
    },
  },
});

export const { fetchUserSuccess } = userListSlice.actions;
export default userListSlice.reducer;

export const fetchUserData = () => async (dispatch, getState) => {
  try {
    const token = getState().auth?.token;
    const response = await userListServices.getUserList(token);
    dispatch(fetchUserSuccess(response));
    console.log("loged response", response);
  } catch (error) {
    console.log("user data is not fetched");
  }
};
