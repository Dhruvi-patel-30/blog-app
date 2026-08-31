import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Logo from "./Logo";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { Image } from "react-bootstrap";
import { assets } from "../assets/assets";
import NavbarLink from "./NavbarLink";
import NavLink from "./NavLink";
import FontAwesomeIcon from "./FontAwesomeIcon";
import { useSelector, useDispatch } from "react-redux";
import { loadProfileData } from "../redux/slices/userProfileSlice";
import { fetchWishlist } from "../redux/slices/blogSlice";
import authServices from "../services/authService";
import { useNavigate } from "react-router-dom";

const FoodNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profileData } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  const { wishlistBlog } = useSelector((state) => state.blog);
  const wishlistLength = wishlistBlog?.likes?.length || 0;

  useEffect(() => {
    if (token && !profileData) {
      dispatch(loadProfileData());
      dispatch(fetchWishlist());
    }
  }, [dispatch, profileData, token]);

  const data = profileData.userdetail;
  const img = data?.userImagePath;

  const handleLogout = async (e) => {
    try {
      console.log("hello...");
      const response = await authServices.logOut(token);
      navigate("/login");
      localStorage.removeItem("token");
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar
        collapseOnSelect
        expand="lg"
        className="bg-body-tertiary shadow-lg rounded m-3"
        style={{ height: "70px", zIndex: 1050, position: "relative" }}
      >
        <Container className="d-flex align-items-center justify-content-between position-relative h-100">
          {/* brand start */}
          <div>
            <Navbar.Brand
              href="/"
              className="d-flex align-items-center "
              style={{
                height: "100%",
                position: "relative",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  height: "110px",
                  width: "auto",
                }}
              >
                <Logo style={{ height: "100%", width: "auto" }} />
              </div>
            </Navbar.Brand>
          </div>
          {/* brand end */}

          <Navbar.Toggle aria-controls="responsive-navbar-nav zIndex-0" />

          <Navbar.Collapse
            id="responsive-navbar-nav "
            className="text-center justify-content-center align-items-center bg-body-tertiary"
          >
            {/* nav link start */}
            <Nav className="mx-lg-auto gap-4 align-items-center justify-content-center text-center my-lg-0 fw-bold">
              <NavLink />
            </Nav>
            {/* nav link end */}

            {/* nav icon start */}
            <Nav className="align-items-center justify-content-center gap-2 ms-lg-auto">
              <Nav.Link
                href="wishlist"
                className="d-flex align-items-center justify-content-center"
              >
                <div className="position-relative d-inline-block hover">
                  <FontAwesomeIcon
                    icon={faHeart}
                    style={{ color: "black", fontSize: "30px" }}
                  />
                  <span
                    className="position-absolute bg-danger top-0 start-100 translate-middle badge rounded-pill"
                    style={{
                      fontSize: "0.65rem",
                    }}
                  >
                    {wishlistLength}
                  </span>
                </div>
              </Nav.Link>
              <Nav.Link
                href="/profile"
                className="d-flex align-items-center justify-content-center hover"
              >
                <Image
                  src={img}
                  alt="profile"
                  roundedCircle
                  style={{ height: "45px", width: "45px", objectFit: "cover" }}
                />
              </Nav.Link>
              <Nav.Link
                onClick={handleLogout}
                // href="/login"
                className="d-flex align-items-center justify-content-center hover"
              >
                <FontAwesomeIcon
                  icon={faRightFromBracket}
                  style={{ color: "black", fontSize: "30px" }}
                />
              </Nav.Link>
            </Nav>
            {/* nav icon end */}
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};

export default FoodNavbar;
