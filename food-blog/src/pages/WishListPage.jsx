import React, { useEffect } from "react";
import { Container, Col, Row, Form, Card } from "react-bootstrap";
import FontAwesomeIcon from "../components/FontAwesomeIcon";
import { faHeart as faHeartSolid } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import SiteText from "../components/SiteText";
import CategoryList from "../components/CategoryList";
import BlogCard from "../components/BlogCard";
import WishListHead from "../components/WishListHead";
import { useState } from "react";
import { faHeart as faHeartRegular } from "@fortawesome/free-regular-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchWishlist, fetchAllBlogs } from "../redux/slices/blogSlice";
import userListServices from "../redux/slices/userListSlice";
import { fetchUserData } from "../redux/slices/userListSlice";
import blogServices from "../services/blogService";

const WishListPage = () => {
  // const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectCategory, setSelectedCategory] = useState("");
  const dispatch = useDispatch();
  const { userList } = useSelector((state) => state.userList);
  const userListcard = userList?.users || [];
  // console.log("user:", userListcard);
  // dispatch(fetchWishlist());
  const { wishlistBlog, blogsData } = useSelector((state) => state.blog);
  // console.log("wish:", blogsData.blogs);
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      dispatch(fetchWishlist());
      dispatch(fetchAllBlogs({ category: selectCategory }));
      dispatch(fetchUserData());
    }
  }, [dispatch, token, selectCategory]);
  const allBlog = blogsData?.blogs || [];
  // console.log("all blog:", allBlog);

  const wishlistblog = wishlistBlog.likes || [];
  // console.log("wishlist blog:", wishlistblog);

  const removeWIshlist = async (blog) => {
    const id = blog._id;
    const response = await blogServices.disLike(id, token);

    dispatch(fetchWishlist());
  };
  return (
    <>
      <WishListHead />
      <Container>
        <Row>
          <div className="align-items-center d-flex flex-column flex-md-row  flex-lg-row justify-content-between mt-5 mt-md-2 mb-4">
            {" "}
            <section className="d-flex flex-row gap-2 ">
              <SiteText
                text="My Wishlist"
                className="text-success fs-3 text-center fw-bold  align-items-center justify-content-center mb-0"
                style={{ color: "rgba(39, 67, 47, 1.00)" }}
              />
            </section>
            <section>
              <Form.Select
                className="p-2 mt-4 mt-md-0 text-success focus-ring focus-ring-success border-success-subtle px-5"
                color="rgba(77, 109, 71, 1.00)"
                value={selectCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="" className="bg-success-subtle">
                  All
                </option>
                <CategoryList />
              </Form.Select>
            </section>
          </div>
        </Row>
        <Row>
          {allBlog
            .filter((blog) =>
              wishlistblog.map(String).includes(String(blog._id)),
            )
            .map((blog) => {
              const isWishlist = true;
              const auther =
                // userListcard &&
                userListcard?.find((user) => user._id === blog.userId);
              const autherName = auther
                ? auther.firstname + " " + auther.lastname
                : "Unknown Author";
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
                      onClick={() => removeWIshlist(blog)}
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
                        icon={faHeartSolid}
                        style={{
                          // color: isWishlisted ? "red" : "gray",
                          color: "red",
                          fontSize: "1.2rem",
                        }}
                      />
                    </button>
                  }
                />
              );
            })}
         
        </Row>

        {/* </Col> */}
      </Container>
    </>
  );
};

export default WishListPage;
