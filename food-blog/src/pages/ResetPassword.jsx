import React, { useEffect, useState } from "react";
import { assets, containerStyle } from "../assets/assets";
import { Container, Form, Card, Image, Col } from "react-bootstrap";
import UserInput from "../components/UserInput";
import Logo from "../components/Logo";
import FormHeading from "../components/FormHeading";
import LinkForm from "../components/LinkForm";
import SiteButton from "../components/SiteButton";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import authServices from "../services/authService";
import {
  authStart,
  authError,
  sendOtpSuccess,
  resetPasswordSuccess,
  resetState,
} from "../redux/slices/authSlice";

const ResetPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isSuccess, isError, message } = useSelector(
    (state) => state.auth,
  );
  const [isSentOtp, setIsSentOtp] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
  });

  useEffect(() => {
    if (isSuccess && message) {
      alert(message);
      if (message.toLowerCase().includes("otp")) {
        setIsSentOtp(true);
      } else {
        navigate("/login");
      }
      dispatch(resetState());
    }
    if (isError && message) {
      alert(message);
      dispatch(resetState());
    }
  }, [isSuccess, isError, isLoading, message, dispatch, navigate]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendOtp = async () => {
    if (!formData.email) {
      alert("please Enter the email first");
      return;
    }
    try {
      dispatch(authStart());
      const response = await authServices.forgetOtp({ email: formData.email });
      dispatch(sendOtpSuccess(response));
    } catch (error) {
      const message = "OTP Sending failed";
      console.log("OTP Error:", error.response?.data);
      dispatch(authError(message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.otp || !formData.newPassword) {
      alert("please enter the OTP and your new password");
      return;
    }
    try {
      dispatch(authStart());
      const response = await authServices.ResetPassword(formData);
      console.log("LOGIN RESPONSE", response);
      dispatch(resetPasswordSuccess(response));
    } catch (error) {
      console.log("STATUS:", error.response?.status);
      console.log("BACKEND ERROR:", error.response.data);
      const message = "password updated failed";
      dispatch(authError(message));
    }
  };

  return (
    <div
      style={{ minHeight: "100vh", overflowY: "auto", position: "relative" }}
      className=" d-flex flex-column"
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage: `url(${assets.formBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(2px)",
          zIndex: 0,
        }}
      />

      <div
        className="row justify-content-center m-0 w-100 min-vh-100 align-items-center"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <Card
            style={{ ...containerStyle, position: "relative" }}
            className="shadow my-5 mx-4 mx-lg-5 p-3 hover"
          >
            <Logo style={{ width: "150px" }} className={"ms-4 mt-2"} />
            <FormHeading
              heading="Reset Password"
              subHeading={
                !isSentOtp
                  ? "Enter your email to request a verification OTP."
                  : "Enter the OTP sent to your email and choose a new password."
              }
            />
            <Form className="px-2 mt-5" onSubmit={handleSubmit}>
              <UserInput
                type="email"
                name="email"
                onChange={handleInputChange}
                value={formData.email}
                placeholder="Enter Email"
                className="form-control p-2"
                className2="mb-4 px-lg-4"
                readOnly={isSentOtp}
              />

              {!isSentOtp ? (
                <div className="d-flex justify-content-center mb-3 mt-4">
                  <SiteButton
                    text={isLoading ? "Sending..." : "Send OTP"}
                    type="button"
                    onClick={handleSendOtp}
                    disabled={isLoading}
                    variant={"success"}
                    className={"btn justify-content-center p-2"}
                    style={{ width: "70%" }}
                  />
                </div>
              ) : (
                <>
                  <UserInput
                    type="text"
                    name="otp"
                    onChange={handleInputChange}
                    value={formData.otp}
                    placeholder="Enter Valid OTP"
                    className="form-control p-2"
                    className2="mb-4 px-lg-4"
                  />

                  <UserInput
                    type="password" 
                    name="newPassword"
                    onChange={handleInputChange}
                    value={formData.newPassword}
                    placeholder="Enter New Password"
                    className="form-control p-2"
                    className2="mb-4 px-lg-4"
                  />

                  <div className="d-flex justify-content-center mb-3 mt-4">
                    <SiteButton
                      text={isLoading ? "Updating..." : "Reset Password"}
                      type="submit"
                      disabled={isLoading}
                      variant={"success"}
                      className={"btn justify-content-center p-2"}
                      style={{ width: "70%" }}
                    />
                  </div>
                </>
              )}
            </Form>
            <LinkForm
              text="Already have an account?"
              link="Login here"
              path="/login"
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
