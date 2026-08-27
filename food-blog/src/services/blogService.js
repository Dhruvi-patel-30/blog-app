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

const blogServices = {
  createBlog,
  editBlog,
};

export default blogServices;
