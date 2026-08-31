import axios from "axios";
import CategoryList from "../components/CategoryList";
import axiosInstance from "../utils/api";

const createBlog = async (formData, token) => {
  const response = await axiosInstance.post("/blog/posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const editBlog = async (formData, token, blogId) => {
  const response = await axiosInstance.patch(
    `/blog/editdata?blogId=${blogId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

const deleteBlog = async (token, blogId) => {
  const response = await axiosInstance.delete(`/blog/delete?blogId=${blogId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

const getBlogs = async (token, userid, category) => {
  const response = await axiosInstance.get(
    `/blog/get?userid=${userid}&category=${category}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  return response.data;
};

const blogByUserId = async (userid, token) => {
  const response = await axiosInstance.get(
    `/blog/getbloguser?userId=${userid}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );
};

const getlikeBlog = async (token) => {
  const response = await axiosInstance.get("/blog/like/get", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const likeBlog = async (blogId, token) => {
  const response = await axiosInstance.post(
    `/blog/like/post?blogId=${blogId}`,
    { blogId },
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  return response.data;
};

const disLike = async (blogId, token) => {
  const response = await axiosInstance.delete(
    `/blog/like/delete?blogId=${blogId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  return response;
};
const blogServices = {
  createBlog,
  editBlog,
  deleteBlog,
  getBlogs,
  blogByUserId,
  getlikeBlog,
  likeBlog,
  disLike,
};

export default blogServices;
