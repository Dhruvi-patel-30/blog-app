import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { assets, formBgImg, containerStyle } from "../assets/assets";
import { Form, Card, Image } from "react-bootstrap";
import UserInput from "../components/UserInput";
import Logo from "../components/Logo";
import FormHeading from "../components/FormHeading";
import LinkForm from "../components/LinkForm";
import SiteButton from "../components/SiteButton";
import {
  authStart,
  sendOtpSuccess,
  signUpSuccess,
  authError,
  resetState,
  setToken,
} from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import authServices from "../services/authService";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, isSuccess, isError, message, token } = useSelector(
    (state) => state.auth,
  );

  const [imgPreview, setImgPreview] = useState(assets.new3);
  const [userPhoto, setUserPhoto] = useState(null);
  const [isotpSent, setIsotpSent] = useState(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
  });

  useEffect(() => {
    if (isSuccess && message) {
      alert(message);
      setIsotpSent(true);

      dispatch(resetState());
    }
    if (isError && message) {
      alert(message);
      dispatch(resetState());
    }
  }, [isSuccess, isError, isLoading, message, dispatch]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserPhoto(file);
      const localUrl = URL.createObjectURL(file);
      setImgPreview(localUrl);
    }
  };

  const handleSendOtp = async () => {
    if (!formData.email) {
      alert("plese fill out the email entry area first!");
      return;
    }
    try {
      dispatch(authStart());
      const response = await authServices.sendOtp(formData.email);
      dispatch(sendOtpSuccess(response));
    } catch (error) {
      const message = "OTP sending failed";

      console.log("OTP Error:", error.response?.data);
      dispatch(authError(message));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("your password and confirmPassword does not match!");
      return;
    }
    if (!formData.otp) {
      alert("enter valid OTP");
      return;
    }
    try {
      dispatch(authStart());
      const data = new FormData();
      data.append("firstname", formData.firstname);
      data.append("lastname", formData.lastname);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("confirmPassword", formData.confirmPassword);
      data.append("otp", formData.otp);
      if (userPhoto) {
        data.append("userphoto", userPhoto);
      }
      const response = await authServices.signUp(data);
      console.log("REGISTER RESPONSE:", response);
      dispatch(setToken(response.token));
      dispatch(signUpSuccess(response));
      window.location.href = "/";
    } catch (error) {
      console.log("STATUS:", error.response?.status);
      console.log("BACKEND ERROR:", error.response?.data);
      console.log("FULL ERROR:", error);

      const message = "Registration failed";

      dispatch(authError(message));
    }
  };
  return (
    <div
      style={{
        formBgImg,
        minHeight: "100vh",
        overflowY: "auto",
        position: "relative",
      }}
      className=" d-flex flex-column"
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100 "
        style={{
          backgroundImage: `url(${assets.formBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(2px)",
          zIndex: 0,
        }}
      />
      <div
        className="row justify-content-center m-0 w-100 min-vh-100 align-items-center position-relative"
        style={{ zIndex: "1" }}
      >
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
          <Card
            style={{ ...containerStyle, position: "relative" }}
            className="shadow my-5 mx-4 mx-lg-5 p-3 hover"
          >
            <Logo style={{ width: "150px" }} className={"ms-4 mt-2 "} />
            <FormHeading
              heading="Create Account"
              subHeading="join our community today!"
            />
            <Form className="px-2" onSubmit={handleSubmit}>
              <Form.Group className="d-flex justify-content-center mb-3 ">
                <label htmlFor="img">
                  <Image
                    src={imgPreview}
                    roundedCircle
                    style={{
                      height: "130px",
                      width: "130px",
                      objectFit: "cover",
                      border: "dashed",
                      borderColor: "lightgreen",
                      borderWidth: "1px",
                      cursor: "pointer",
                    }}
                  />
                  <Form.Control
                    onChange={handleFileChange}
                    type="file"
                    accept="image/*"
                    hidden
                    id="img"
                  ></Form.Control>
                </label>
              </Form.Group>
              <UserInput
                type="text"
                name="firstname"
                value={formData.firstname}
                onChange={handleInputChange}
                placeholder="Enter First Name"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />
              <UserInput
                type="text"
                name="lastname"
                value={formData.lastname}
                onChange={handleInputChange}
                placeholder="Enter Last Name"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />
              <UserInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter Email"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />
              <UserInput
                type="Password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter Password"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />
              <UserInput
                type="Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Enter Confirm Password"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />
              {isotpSent && (
                <UserInput
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleInputChange}
                  placeholder="Enter Valid OTP"
                  className="form-control p-2"
                  className2="mb-4  px-lg-4"
                />
              )}

              <div className="d-flex justify-content-center mb-3 mt-4">
                {!isotpSent ? (
                  <SiteButton
                    type="button"
                    onClick={handleSendOtp}
                    disabled={isLoading}
                    text="Send OTP"
                    variant={"success"}
                    className={"btn justify-content-center p-2"}
                    style={{ width: "70%" }}
                  />
                ) : (
                  <SiteButton
                    type="submit"
                    disabled={isLoading}
                    text={isLoading ? "Saving Credentials..." : "Register"}
                    variant={"success"}
                    className={"btn justify-content-center p-2"}
                    style={{ width: "70%" }}
                  />
                )}
              </div>
            </Form>
            <LinkForm
              text="Already haven an account?"
              link="Login here"
              path="/login"
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Register;
