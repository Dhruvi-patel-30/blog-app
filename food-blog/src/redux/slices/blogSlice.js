import { createSlice } from "@reduxjs/toolkit";
import blogServices from "../../services/blogService";

const initialState = {
  isEdit: false,
  blogsData: [],
  userBlogs: [],
  wishlistBlog: [],
  wishlist: false,
};

const blogSlice = createSlice({
  name: "blogs",
  initialState,
  reducers: {
    setIsEditMode: (state, action) => {
      state.isEdit = action.payload;
    },
    getBlodSuccess: (state, action) => {
      state.blogsData = action.payload;
    },
    getUserBlogSuccess: (state, action) => {
      state.userBlogs = action.payload;
    },
    addWishlistSuccess: (state, action) => {
      state.wishlistBlog = action.payload;
    },
    wishlistReset: (state) => {
      state.wishlist = false;
    },
  },
});

export const {
  setIsEditMode,
  getBlodSuccess,
  getUserBlogSuccess,
  addWishlistSuccess,
} = blogSlice.actions;
export default blogSlice.reducer;

export const fetchAllBlogs =
  ({ id = "", category = "" } = {}) =>
  async (dispatch, getState) => {
    try {
      const token = getState().auth?.token || localStorage.getItem("token");
      const response = await blogServices.getBlogs(token, id, category);
      // console.log("All BLOGS RESPONSE:", response);
      dispatch(getBlodSuccess(response));
    } catch (error) {
      console.log(error);
    }
  };

export const fetchWishlist = () => async (dispatch, getState) => {
  try {
    const token = getState()?.auth?.token || localStorage.getItem("token");
    const response = await blogServices.getlikeBlog(token);
    console.log("FETCH LIKE RESPONSE", response);
    dispatch(addWishlistSuccess(response));
  } catch (error) {
    console.error(error);
  }
};

export const addWishlist = (id) => async (dispatch, getState) => {
  try {
    const token = getState()?.auth?.token || localStorage.getItem("token");
    const response = await blogServices.likeBlog(id, token);
    console.log("LIKE RESPONSE", response);
    dispatch(addWishlistSuccess(response));
  } catch (error) {
    console.error(error);
  }
};

