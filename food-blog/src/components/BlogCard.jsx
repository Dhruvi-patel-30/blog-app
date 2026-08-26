import React, { useState } from "react";
import { Col, Row, Card, Button, Modal } from "react-bootstrap";
import { assets } from "../assets/assets";
import {
  faLeaf,
  faTrash,
  faPen,
  faBookOpen,
  faUser,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const BlogCard = ({
  blogData,
  editIcon,
  deleteIcon,
  wishlistIcon,
  autherName,
}) => {
  const [showModel, setShowModel] = useState(false);

  const handleClose = () => setShowModel(false);
  const handleShow = () => setShowModel(true);

  return (
    <>
      <Col xs={12} md={6} lg={4} className="mb-3">
        <Card className="hover">
          <div className="position-relative">
            <Card.Img
              variant="top"
              src={blogData?.blogImagePath}
              className="p-2 rounded-4 object-fit-cover"
              style={{ height: "200px" }}
            />

            {wishlistIcon}
          </div>

          <Card.Body>
            <Card.Title className="fw-bold fs-3">
              Title : <span className=" fw-semibold">{blogData?.title}</span>
            </Card.Title>
            <hr />
            <Card.Text className="fw-bold fs-5">
              <FontAwesomeIcon
                icon={faTag}
                flip="horizontal"
                style={{
                  color: "rgba(63, 115, 27, 1.00)",
                }}
              />{" "}
              Category:{" "}
              <span className="fw-semibold">{blogData?.category}</span>{" "}
            </Card.Text>
            {/* <Card.Text className="fw-bold fs-5">
              <FontAwesomeIcon
                icon={faUser}
                style={{
                  color: "rgba(63, 115, 27, 1.00)",
                }}
              />{" "}
              Author: <span className="fw-semibold">Auther Name</span>{" "}
            </Card.Text> */}
            {autherName}
            <Card.Text className="line-clamp-3">
              <span className="fw-bold ">Description: </span>
              {blogData?.description}
            </Card.Text>

            <div className="d-flex gap-3 justify-content-center align-items-centermx-auto">
              <Button
                className="border-0 p-2 px-3"
                style={{
                  backgroundColor: "rgba(73, 122, 35, 1.00)",
                  color: "white ",
                }}
                onClick={handleShow}
              >
                Read More
              </Button>
              {editIcon}
              {deleteIcon}
            </div>
          </Card.Body>
        </Card>
      </Col>
      <Modal show={showModel} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold fs-3 text-capitalize">
            {blogData?.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <img
            src={blogData?.blogImagePath}
            className="w-100 rounded-4 mb-3 object-fit-cover"
            style={{ height: "250px" }}
          />

          <div className="mb-2">
            <FontAwesomeIcon
              icon={faTag}
              style={{ color: "rgba(63, 115, 27, 1.00)" }}
            />{" "}
            <span className="fw-bold fs-5">Category:</span>{" "}
            <span className="fs-5">{blogData?.category}</span>
          </div>

          <div className="mb-3">
            <FontAwesomeIcon
              icon={faUser}
              style={{ color: "rgba(63, 115, 27, 1.00)" }}
            />{" "}
            <span className="fw-bold fs-5">Author:</span>{" "}
            <span className="fs-5">{blogData?.author}</span>
          </div>

          <p
            className="text-muted border-top pt-2"
            style={{ whiteSpace: "pre-line" }}
          >
            <span className="fw-bold ">Description: </span>
            {blogData?.description}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default BlogCard;
