import React from "react";
import { Button } from "react-bootstrap";

const SiteButton = ({
  text,
  style,
  className,
  variant,
  icon,
  icon2,
  disabled,
  type,
  onClick,
}) => {
  return (
    <>
      <Button
        variant={variant}
        style={style}
        className={className}
        type={type || "button"}
        onClick={onClick}
      >
        {icon2}
        {text}
        {icon}
      </Button>
    </>
  );
};

export default SiteButton;
