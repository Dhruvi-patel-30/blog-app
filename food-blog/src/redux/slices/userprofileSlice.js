import { createSlice } from "@reduxjs/toolkit";
import userProfileServices from "../../services/userProfileService";

const initialState = {
  profileData: '',
  token: localStorage.getItem("token") || null,
};

const userProfileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    fetchUserSuccess: (state, action) => {
      state.profileData = action.payload;
    },
  },
});

export const { fetchUserSuccess } = userProfileSlice.actions;
export default userProfileSlice.reducer;

export const fetchUserData = () => async (dispatch, getState) => {
  try {
    const token = getState().profile?.token;
    console.log("token sent to api ", token);
    const response = await userProfileServices.getUserList(token);
    dispatch(fetchUserSuccess(response));

    console.log("loged response", response);
  } catch (error) {
    console.log("user data is not fetched");
  }
};
