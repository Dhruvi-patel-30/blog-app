import axiosInstance from "../utils/api";

const userProfile = async (token) => {
  const response = await axiosInstance.get("/blog/loginuser", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

const updateProfile = async (formData, token) => {
  const response = await axiosInstance.patch("/auth/updateprofile",formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const userProfileServices = { userProfile, updateProfile };
export default userProfileServices;
