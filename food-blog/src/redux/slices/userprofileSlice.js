import { createSlice } from "@reduxjs/toolkit";
import userProfileServices from "../../services/userProfileService";

const initialState = {
  profileData: "",
  isEdit: false,
};

const userListSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    fetchProfileSuccess: (state, action) => {
      state.profileData = action.payload;
    },
    editProfileStart: (state) => {
      state.isEdit = true;
    },
    editProfileSuccess: (state) => {
      state.isEdit = false;
    },
  },
});

export const { fetchProfileSuccess, editProfileStart, editProfileSuccess } =
  userListSlice.actions;
export default userListSlice.reducer;

export const loadProfileData = () => async (dispatch, getState) => {
  try {
    const token = getState()?.auth?.token;
    const response = await userProfileServices.userProfile(token);
    dispatch(fetchProfileSuccess(response));
    console.log(response);
  } catch (error) {
    console.error(error);
  }
};
