import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import SiteText from "../components/SiteText";
import { Form, FormControl, Image } from "react-bootstrap";
import SiteButton from "../components/SiteButton";
import UserInput from "../components/UserInput";
import FormLabel from "../components/FormLabel";
import { useState } from "react";
import { useRef } from "react";
import CategoryList from "../components/CategoryList.jsx";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import blogServices from "../services/blogService.js";
import authSlice from "../redux/slices/authSlice.js";
import { setIsEditMode } from "../redux/slices/blogSlice.js";

const AddBlog = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { isEdit } = useSelector((state) => state.blog);

  const hiddenFileInput = useRef(null);

  const [blogId, setBlogId] = useState(null);
  const [error, setError] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(assets.upload_img);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
  });

  useEffect(() => {
    if (isEdit) {
      const blog = JSON.parse(localStorage.getItem("ediBlogData"));
      if (blog) {
        setBlogId(blog._id);
        setFormData({
          title: blog.title || "",
          category: blog.category || "",
          content: blog.description || "",
        });
        setImagePreview(blog.blogImagePath);
        console.log("blog", blog);
      }
    }
  }, [isEdit]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleImageClick = () => {
    hiddenFileInput.current.click();
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setImageFile(selectedFile);
      setImagePreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category || !formData.content) {
      alert("please fill in all Fields");
      return;
    }
    if (formData.content.length < 100) {
      alert("please enter blog description minimum 100 charactre");
      return;
    }
    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("category", formData.category);
      if (isEdit) {
        data.append("description", formData.content);
      }
      data.append("content", formData.content);
      if (imageFile) {
        data.append("blog", imageFile);
      }
      if (isEdit) {
        const response = await blogServices.editBlog(data, token, blogId);
        console.log("BLOG UPDATED SUCCESSFULLY", response);
        alert("Blog Updated successfully");
        dispatch(setIsEditMode(false));
        localStorage.removeItem("ediBlogData");
        navigate("/profile");
      } else {
        const response = await blogServices.createBlog(data, token);
        console.log("BLOG CREATED RESPONSE", response);

        alert("Blog created successfully.");
        navigate("/profile");
      }
    } catch (error) {
      console.log(error);
      setError("failed to blog created");
    }
  };
  const imgReset = () => {
    setImageFile(null);
    setImagePreview(assets.upload_img);
  };

  return (
    <div
      style={{ height: "auto", position: "relative" }}
      className="d-flex flex-column m-3 rounded align-items-center pb-5"
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100 rounded"
        style={{
          backgroundImage: `url(${assets.addBlogBG})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          zIndex: 0,
        }}
      />
      <div
        className="text-center mt-4 d-flex flex-column align-items-center"
        style={{
          position: "relative",
          width: "70%",
          minWidth: "250px",
          zIndex: 1,
        }}
      >
        <SiteText
          text={isEdit ? "Edit Your Blog" : "Add New Blog"}
          className="fw-semibold fs-2 text-center"
        />

        <Form
          className="d-flex flex-column mt-2 w-100 align-items-center"
          onSubmit={handleSubmit}
        >
          <Form.Group
            className="mb-3 w-100 text-start"
            controlId="blogImageUpload"
          >
            <FormLabel
              text="Upload Blog Image"
              className="fs-6 fw-semibold mb-0"
              className2="d-flex"
            />
            <FormControl
              type="file"
              ref={hiddenFileInput}
              onChange={handleImageChange}
              className="d-none"
              accept="image/*"
            />
            <Image
              src={imagePreview}
              className="w-75 object-fit-cover p-1 rounded-5 img-fluid"
              onClick={handleImageClick}
              style={{
                backgroundPosition: "top center",
                border: "2px dashed green",
                height: "250px",
                minHeight: "100px",
                maxWidth: "400px",
                minWidth: "240px",
                cursor: "pointer",
              }}
            />
          </Form.Group>

          <UserInput
            label={
              <FormLabel text="Blog Title" className="fs-6 fw-semibold mb-0" />
            }
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter Blog Title"
            className="p-2"
            className2="mb-3 w-100 text-start"
          />

          <Form.Group
            className="mb-3 w-100 text-start"
            controlId="exampleForm.ControlTextarea1"
          >
            <FormLabel
              text="Category"
              className="fs-6 fw-semibold mb-0"
              className2="d-flex"
            />
            <Form.Select
              className="p-2 focus-ring focus-ring-success border-success-subtle"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option className="bg-success-subtle" value="">
                Select Category
              </option>

              <CategoryList />
            </Form.Select>
          </Form.Group>

          <UserInput
            label={
              <FormLabel
                text="Blog Description"
                className="fs-6 fw-semibold mb-0"
              />
            }
            as="textarea"
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            rows={4}
            placeholder="Write your blog content here..."
            className="p-2"
            className2="mb-3 w-100 text-start"
          />
          <div className="d-flex flex-column flex-md-row flex-lg-row gap-4">
            <SiteButton
              onClick={imgReset}
              type="reset"
              text="cancle"
              className="mt-4 bg-transparent text-success border-success p-2"
            />
            <SiteButton
              type="submit"
              text={isEdit ? "Update" : "Publish Blog"}
              className="mt-lg-4 mt-2 bg-success border-0 p-2"
            />
          </div>
        </Form>
      </div>
    </div>
  );
};

export default AddBlog;
