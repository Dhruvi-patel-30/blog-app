import React, { useState, useEffect, useRef } from "react";
import { Row, Col, Image, Form, FormControl } from "react-bootstrap";
import { assets } from "../assets/assets";
import SiteText from "./SiteText";
import SiteButton from "./SiteButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faPen } from "@fortawesome/free-solid-svg-icons";
import UserInput from "./UserInput";
import FormLabel from "./FormLabel";
import { fetchProfileSuccess } from "../redux/slices/userProfileSlice";
import { useDispatch, useSelector } from "react-redux";
import userProfileServices from "../services/userProfileService";
import {
  editProfileStart,
  editProfileSuccess,
  loadProfileData,
} from "../redux/slices/userProfileSlice";

const ProfileDetail = () => {
  const dispatch = useDispatch();
  const hiddenFileInput = useRef(null);

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });
  const { profileData, isEdit } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  const userDetail = profileData?.userdetail;

  useEffect(() => {
    if (token) {
      dispatch(loadProfileData(token));
    }
  }, [dispatch, token]);

  useEffect(() => {
    if (userDetail) {
      setFormData({
        firstname: userDetail.firstname,
        lastname: userDetail.lastname,
        email: userDetail.email,
        image: userDetail.userImagePath,
      });
    }
  }, [userDetail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isEdit) {
      dispatch(editProfileStart());
    } else {
      try {
        const data = new FormData();
        data.append("firstname", formData.firstname);
        data.append("lastname", formData.lastname);
        if (hiddenFileInput.current.files[0]) {
          data.append("userphoto", hiddenFileInput.current.files[0]);
        }
        const response = await userProfileServices.updateProfile(data, token);

        if (response) {
          dispatch(fetchProfileSuccess(response));
          dispatch(editProfileSuccess());
          alert("profile updated successfully");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImgChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFormData({
        ...formData,
        image: URL.createObjectURL(selectedFile),
      });
    }
  };
  const handleImgClick = () => {
    hiddenFileInput.current.click();
  };
  return (
    <Form className="border m-3 mb-5 rounded" onSubmit={handleSubmit}>
      <Row className=" text-center justify content-between">
        <Col
          xs={12}
          md={4}
          lg={3}
          className=" align-items-center d-flex justify-content-center"
        >
          <div className="p-3">
            {" "}
            <FormControl
              type="file"
              ref={hiddenFileInput}
              onChange={handleImgChange}
              className="d-none"
              accept="image/*"
            />
            <Image
              src={formData.image}
              onClick={isEdit ? handleImgClick : undefined}
              className="me-lg-4 mx-md-1 me-0 object-fit-cover "
              thumbnail
              roundedCircle
              style={{
                borderRadius: "50%",
                height: "150px",
                width: "150px",
                cursor: isEdit ? "pointer" : "default",
              }}
            />
          </div>

          <div
            className="d-none d-lg-block d-md-block bg-secondary bg-opacity-50"
            style={{
              width: "2px",
              height: "80%",
              alignSelf: "center",
              mixWidth: "1px",
            }}
          />
        </Col>
        <Col xs={12} md={8} lg={9} className="">
          <div className=" d-flex flex-column flex-lg-row flex-md-row align-items-center justify-content-between mt-3">
            <div className=" d-flex mb-3 ">
              <div
                style={{
                  backgroundColor: "rgba(236, 249, 223, 1.00)",
                  height: "50px",
                  width: "50px",
                  borderRadius: "50%",
                }}
                className="align-items-center d-flex justify-content-center "
              >
                <FontAwesomeIcon
                  size="2x"
                  icon={faUser}
                  style={{
                    color: "rgba(63, 115, 27, 1.00)",
                  }}
                />
              </div>
              <SiteText
                text="Profile Details"
                className="fs-2 fw-bold mb-0 ms-2"
              />
            </div>

            <div className="pe-lg-5 pe-md-3 pe-0 mb-3">
              <SiteButton
                type="submit"
                text={isEdit ? "Update" : "Edit"}
                className=" fw-semibold border-0 w-100 p-2"
                style={{
                  backgroundColor: "rgba(236, 249, 223, 1.00)",
                  color: "rgba(30, 56, 16, 1.00)",
                }}
                icon2={
                  <FontAwesomeIcon
                    className="me-2"
                    icon={faPen}
                    style={{
                      color: "rgba(63, 115, 27, 1.00)",
                    }}
                  />
                }
              />
            </div>
          </div>

          <div className=" me-0 me-md-3 me-lg-5 w-lg-50 w-md-50 p-3">
            <div className="d-flex flex-column mt-2 col-12 col-md-12 col-lg-9">
              <UserInput
                label={
                  <FormLabel
                    text="First Name"
                    className="fs-6 fw-semibold mb-0"
                  />
                }
                name="firstname"
                type="text"
                disabled={!isEdit}
                value={formData.firstname}
                onChange={handleInputChange}
                placeholder="Enter First Name"
                className="p-2"
                className2="mb-3 text-start"
              />
              <UserInput
                label={
                  <FormLabel
                    text="Last Name"
                    className="fs-6 fw-semibold mb-0"
                  />
                }
                name="lastname"
                disabled={!isEdit}
                type="text"
                value={formData.lastname}
                onChange={handleInputChange}
                placeholder="Enter Last Name"
                className="p-2"
                className2="mb-3 text-start"
              />
              <UserInput
                label={
                  <FormLabel text="Email" className="fs-6 fw-semibold mb-0" />
                }
                type="text"
                disabled={!isEdit}
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter Last Name"
                className="p-2"
                className2="mb-3 text-start"
              />
            </div>
          </div>
        </Col>
      </Row>
    </Form>
  );
};

export default ProfileDetail;
