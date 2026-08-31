import React, { useEffect } from "react";
import {
  Container,
  Col,
  Row,
  Card,
  ListGroup,
  Image,
  Form,
} from "react-bootstrap";
import SiteText from "./SiteText";
import {
  faFileLines,
  faUserGroup,
  faHeart as faHeartSolid,
} from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { assets } from "../assets/assets";
import SiteButton from "./SiteButton";
import BlogCard from "./BlogCard";
import CategoryList from "./CategoryList";
import { useState } from "react";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserData } from "../redux/slices/userListSlice";
import {
  fetchAllBlogs,
  fetchWishlist,
  addWishlist,
} from "../redux/slices/blogSlice";
import blogServices from "../services/blogService";

const BlogAndUser = () => {
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const { userList } = useSelector((state) => state.userList);
  const { blogsData } = useSelector((state) => state.blog);
  const { token } = useSelector((state) => state.auth);
  const { wishlistBlog } = useSelector((state) => state.blog);
  const wishlistData = wishlistBlog?.likes || [];
  console.log("wishlist...:", wishlistData);

  const userListcard = userList.users;
  // console.log("user:", userListcard);
  const blogs = blogsData.blogs;
  // console.log("blog", blogs);

 const removeWIshlist = async (blog) => {
   const id = blog._id;
   const response = await blogServices.disLike(id, token);

   dispatch(fetchWishlist());
 };

  useEffect(() => {
    if (token) {
      dispatch(fetchUserData());
      dispatch(fetchAllBlogs({ category: selectedCategory, id: selectedUser }));
      dispatch(fetchWishlist());
    }
  }, [dispatch, token, selectedCategory, selectedUser]);

  const fetchUserBlog = (user) => {
    setSelectedUser(user._id);
  };

  const displayAllBlog = () => {
    setSelectedUser("");
  };

  const likeBlog = (id) => {
    dispatch(addWishlist(id));
    dispatch(fetchWishlist());
  };

  return (
    <Container className="my-5">
      <Row>
        <Col md={3} className="">
          <Card className=" shadow-sm p-3 rounded ">
            <div
              className={`align-items-center d-flex flex-row flex-md-column flex-lg-row justify-content-center gap-2 p-4 ${selectedUser === "" ? "border border-success" : undefined}`}
              style={{
                cursor: "pointer",
              }}
              onClick={() => displayAllBlog()}
            >
              {" "}
              <FontAwesomeIcon
                size="2x"
                icon={faUserGroup}
                className="d-flex align-items-center justify-content-center"
                style={{ color: "rgba(63, 134, 68, 1.00)" }}
              />
              <SiteText
                text="All Users"
                className="text-success fs-4 text-center fw-semibold d-flex align-items-center justify-content-center mb-0"
                style={{ color: "rgba(39, 67, 47, 1.00)" }}
              />
            </div>

            <ListGroup variant="flush " className="mt-4 ">
              {userListcard && userListcard.length > 0 ? (
                userListcard.map((data) => (
                  <ListGroup.Item
                    onClick={() => fetchUserBlog(data)}
                    key={data._id}
                    className="d-flex mt-2 gap-3 gap-md-2  justify-content-lg-start justify-content-md-start justify-content-center align-items-center flex-md-column flex-lg-row"
                    style={{
                      cursor: "pointer",
                      border:
                        selectedUser === data._id
                          ? "2px solid rgba(63, 134, 68, 1.00)"
                          : undefined,
                    }}
                  >
                    <div
                      className="border p-1  justify-content-center align-items-center d-flex"
                      style={{
                        height: "80px",
                        minWidth: "80px",
                        borderRadius: "50%",
                        maxWidth: "80px",
                      }}
                    >
                      <Image
                        src={data.userphoto}
                        roundedCircle
                        className="w-100 h-100 object-fit-cover img-fluid roundedCircle"
                      />
                    </div>
                    <div>
                      <SiteText text={data.firstname} className="fs-4 mb-0 " />
                      <SiteText text={data.lastname} className="fs-4 mb-0 " />
                    </div>
                  </ListGroup.Item>
                ))
              ) : (
                <p>loading user</p>
              )}
            </ListGroup>
          </Card>
        </Col>

        {/* blog list */}

        <Col md={9} className="">
          <div className="align-items-center d-flex flex-column flex-md-row  flex-lg-row justify-content-between mt-5 mt-md-2 mb-4">
            {" "}
            <section className="d-flex flex-row gap-2 ">
              <FontAwesomeIcon
                size="2x"
                icon={faFileLines}
                className="align-items-center justify-content-center "
                style={{ color: "rgba(63, 134, 68, 1.00)" }}
              />
              <SiteText
                text="Latest Food Blog"
                className="text-success fs-3 text-center fw-bold  align-items-center justify-content-center mb-0"
                style={{ color: "rgba(39, 67, 47, 1.00)" }}
              />
            </section>
            <section>
              <Form.Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="p-2 mt-4 mt-md-0 text-success focus-ring focus-ring-success border-success-subtle px-5"
                color="rgba(77, 109, 71, 1.00)"
              >
                <option value="" className="bg-success-subtle">
                  All
                </option>
                <CategoryList />
              </Form.Select>
            </section>
          </div>
          <Row>
            {blogs && blogs.length > 0 ? (
              blogs
                .filter((blog) => !selectedUser || blog.userId == selectedUser)
                .map((blog) => {
                   const isAlreadyLiked = wishlistData
                     .map(String)
                     .includes(String(blog._id));
                  const auther =
                    userListcard &&
                    userListcard.find((user) => user._id === blog.userId);
                  const autherName = auther.firstname + " " + auther.lastname;
                  return (
                    <BlogCard
                      blogData={blog}
                      key={blog._id}
                      autherName={
                        <Card.Text className="fw-bold fs-5">
                          <FontAwesomeIcon
                            icon={faUser}
                            style={{
                              color: "rgba(63, 115, 27, 1.00)",
                            }}
                          />{" "}
                          Author:{" "}
                          <span className="fw-semibold">{autherName}</span>{" "}
                        </Card.Text>
                      }
                      wishlistIcon={
                        <button
                          onClick={() =>
                            isAlreadyLiked
                              ? removeWIshlist(blog)
                              : likeBlog(blog._id)
                          }
                          className="position-absolute btn btn-link p-0 text-decoration-none"
                          style={{
                            top: "20px",
                            right: "20px",
                            zIndex: 10,
                            backgroundColor: "white",
                            borderRadius: "50%",
                            width: "40px",
                            height: "40px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            boxShadow: "0px 2px 5px rgba(0,0,0,0.15)",
                            border: "none",
                          }}
                        >
                          <FontAwesomeIcon
                            icon={
                              wishlistData.includes(blog._id)
                                ? faHeartSolid
                                : faHeartRegular
                            }
                            style={{
                              color: isWishlisted ? "red" : "gray",
                              color: "red",
                              fontSize: "1.2rem",
                            }}
                          />
                        </button>
                      }
                    />
                  );
                })
            ) : (
              <p>No user blog Found</p>
            )}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default BlogAndUser;
