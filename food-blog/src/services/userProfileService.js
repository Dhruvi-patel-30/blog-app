import axiosInstance from "../utils/api";

const getUserList = async (token) => {
  const response = await axiosInstance.get("/auth/getuser", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const userProfileServices = { getUserList };
export default userProfileServices;
