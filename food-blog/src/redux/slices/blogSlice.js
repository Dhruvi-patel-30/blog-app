import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isEdit: false,
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setIsEditMode: (state, action) => {
      state.isEdit = action.payload;
    },
  },
});

export const { setIsEditMode } = blogSlice.actions;
export default blogSlice.reducer;
