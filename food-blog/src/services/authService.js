import axiosInstance from "../utils/api";

const sendOtp = async (email) => {
  const response = await axiosInstance.post("/auth/regsitration", { email });
  return response.data;
};

const signUp = async (formData) => {
  const response = await axiosInstance.post("/auth/signup", formData);
  return response.data;
};

const login = async (formData) => {
  const response = await axiosInstance.post("/auth/login", formData);
  return response.data;
};

const forgetOtp = async (formData) => {
  const response = await axiosInstance.post("/auth/forget-password", formData);
  return response.data;
};

const ResetPassword = async (formData) => {
  const response = await axiosInstance.post("/auth/verify-reset-otp", formData);
  return response.data;
};

const logOut = async (token) => {
  const response = await axiosInstance.post("/auth/logout", {
    Headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response;
};

const authServices = {
  sendOtp,
  signUp,
  login,
  forgetOtp,
  ResetPassword,
  logOut,
};

export default authServices;
