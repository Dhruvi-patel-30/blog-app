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

const getBlog = async (token, userid = "", category = "") => {
  const requesParams = {};

  if(userid){
    requesParams.userId = userid;
  }
  const response = await axiosInstance.get(
    "/blog/get",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      // params: {
      //   userId: userid,
      //   category: category === "all" ? "" : category,
      // },
      params : requesParams,
    },
  );
  return response.data;
};

const blogServices = {
  createBlog,
  getBlog,
};

export default blogServices;
