import React, { useEffect, useState } from "react";
import { assets, containerStyle } from "../assets/assets";
import { Container, Form, Card, Image, Col } from "react-bootstrap";
import UserInput from "../components/UserInput";
import Logo from "../components/Logo";
import FormHeading from "../components/FormHeading";
import LinkForm from "../components/LinkForm";
import FormLabel from "../components/FormLabel";
import SiteButton from "../components/SiteButton";
import {
  authStart,
  authError,
  loginSuccess,
  resetState,
  setToken,
} from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import authServices from "../services/authService";
import { useDispatch, useSelector } from "react-redux";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, isSuccess, isError, message, token } = useSelector(
    (state) => state.auth,
  );

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isError && message) {
      alert(message);
      dispatch(resetState());
    }
    if (isSuccess && message) {
      alert(message);
      dispatch(resetState());
      window.location.href = "/";
    }
  }, [message, dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(authStart());

      const response = await authServices.login(formData);
      console.log("LOGIN RESPONSE: ", response);
      // const token = response.token;
      // localStorage.setItem("axios token", JSON.stringify(token));
      dispatch(setToken(response.token));
      dispatch(loginSuccess(response));
    } catch (error) {
      console.log("STATUS:", error.response?.status);
      console.log("BACKEND ERROR:", error.response.data);
      console.log("FULL ERROR:", error);

      const message = "Login failed";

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
              heading="Welcome Back!"
              subHeading="Login to continue your foodie journey "
            />
            <Form className="px-2 mt-5" onSubmit={handleSubmit}>
              <UserInput
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="form-control p-2"
                className2="mb-4 px-lg-4"
              />
              <UserInput
                type="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="form-control p-2"
                className2="mb-4  px-lg-4"
              />

              <LinkForm
                style={{ textAlign: "right" }}
                link="Forget Password"
                path="/ResetPassword"
              />

              <div className="d-flex justify-content-center mb-3 mt-4">
                <SiteButton
                  type="submit"
                  text="Login"
                  variant={"success"}
                  className={"btn justify-content-center p-2"}
                  style={{ width: "70%" }}
                />
              </div>
            </Form>
            <LinkForm
              text="Dont't have an account?"
              link="Register here"
              path="/register"
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
