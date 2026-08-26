import { createSlice } from "@reduxjs/toolkit";
import userListServices from "../../services/userListService";

const initialState = {
  profileData: "",
  token: localStorage.getItem("token") || null,
};

const userListSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    fetchUserSuccess: (state, action) => {
      state.profileData = action.payload;
    },
  },
});

export const { fetchUserSuccess } = userListSlice.actions;
export default userListSlice.reducer;

export const fetchUserData = () => async (dispatch, getState) => {
  try {
    const token = getState().userList?.token;
    console.log("token sent to api ", token);
    const response = await userListServices.getUserList(token);
    dispatch(fetchUserSuccess(response));

    console.log("loged response", response);
  } catch (error) {
    console.log("user data is not fetched");
  }
};
