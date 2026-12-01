import React from "react";
import { assets } from "../assets/assets";
import SiteText from "../components/SiteText";
import { Form, Image } from "react-bootstrap";
import FontAwesomeIcon from "./FontAwesomeIcon";
import {
  faImage,
  faPenToSquare,
  faEnvelope,
} from "@fortawesome/free-regular-svg-icons";
import { faSeedling } from "@fortawesome/free-solid-svg-icons";
import SiteButton from "../components/SiteButton";

const Main = () => {
  return (
    <div
      style={{ height: "auto", position: "relative" }}
      className=" m-3 rounded "
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100 rounded"
        style={{
          backgroundImage: `url(${assets.contactbg})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          zIndex: 0,
        }}
      />
      <div
        className=" text-md-start p-3 p-sm-4 md-5 p-lg-5 text-center text-lg-start pb-0"
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <SiteButton
          text="GET IN TOUCH"
          className="text-success rounded-5 bg-success bg-opacity-10 border-0 p-2 mb-3"
          style={{ maxWidth: "250px", width: "100%" }}
          icon2={
            <FontAwesomeIcon
              icon={faEnvelope}
              className="pe-2"
              style={{ color: "rgb(45, 170, 105)" }}
            />
          }
        />

        <SiteText
          text=" Contact Us"
          className="text-dark display-3 display-md-2 fw-semibold hover"
        />

        <SiteText
          text="We'd Love to Hear From You!"
          className="display-5 display-md-4 hover"
          style={{ fontFamily: "Brush Script MT, cursive", color: "green" }}
        />

        <SiteText
          text="Have a question, suggestion, or feedback? Feel free to reach out –
          we're here to help."
          className="text-dark  fs-5 fs-md-4  "
        />
      </div>
    </div>
  );
};

export default Main;
