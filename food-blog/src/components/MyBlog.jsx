import React from "react";
import SiteText from "./SiteText";
import { assets } from "../assets/assets";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faTrash,
  faPen,
  faBookOpen,
  faUser,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import {
  Image,
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Button,
} from "react-bootstrap";
import BlogCard from "./BlogCard";
import SiteButton from "./SiteButton";
import { useDispatch, useSelector } from "react-redux";
import userProfileServices from "../services/userProfileService";
import blogServices from "../services/blogService";
import {
  fetchProfileSuccess,
  loadProfileData,
} from "../redux/slices/userProfileSlice";
import { setIsEditMode } from "../redux/slices/blogSlice";
import { useNavigate } from "react-router-dom";

const MyBlog = () => {
  const { profileData } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userBlog = profileData?.loginuserblog;
  console.log(userBlog);

  const handleEditClick = (blog) => {
    dispatch(setIsEditMode(true));
    localStorage.setItem("ediBlogData", JSON.stringify(blog));
    navigate("/addblog");
  };

  const handleDeleteClicke = async (blog) => {
    console.log("delete blog", blog);
    const blogId = blog._id;
    console.log("id", blogId);
    const response = await blogServices.deleteBlog(token, blogId);
    alert("Blog Delete successfully");
    window.location.reload();
  };

  return (
    <div
      className="m-3 rounded "
      style={{ backgroundColor: "rgba(247, 253, 242, 1.00)" }}
    >
      <div className="d-flex flex-column flex-md-row flex-lg-row justify-content-between align-items-center mx-5 mb-4 pt-2">
        <SiteText
          text="My Published Blogs"
          className="fw-semibold fs-1 d-flex align-items-center"
        />
        <Button
          href="/addblog"
          style={{ backgroundColor: "rgba(73, 122, 35, 1.00)" }}
          className="border-0 "
        >
          <FontAwesomeIcon icon={faPlus} /> Add Blog
        </Button>
      </div>

      <Row className="text-center mx-auto px-lg-4">
        {userBlog && userBlog.length > 0 ? (
          userBlog.map((blog) => (
            <BlogCard
              key={blog._id}
              blogData={blog}
              editIcon={
                <>
                  <Button
                    style={{ color: "rgba(73, 122, 35, 1.00)" }}
                    className="bg-transparent border-success p-2"
                    onClick={() => handleEditClick(blog)}
                  >
                    <FontAwesomeIcon icon={faPen} />
                  </Button>
                </>
              }
              deleteIcon={
                <>
                  <Button className="bg-transparent border-danger text-danger p-2">
                    <FontAwesomeIcon
                      icon={faTrash}
                      onClick={() => {
                        handleDeleteClicke(blog);
                      }}
                    />
                  </Button>
                </>
              }
            />
          ))
        ) : (
          <p>NO BLOG FOUND</p>
        )}
      </Row>
    </div>
  );
};

export default MyBlog;
