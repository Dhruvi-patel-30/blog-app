import React from "react";
import { Form } from "react-bootstrap";

const UserInput = ({
  rows,
  as,
  label,
  type,
  placeholder,
  value,
  onChange,
  name,
  className,
  className2,
  disabled,
}) => {
  return (
    <>
      <Form.Group className={className2}>
        {label}
        <Form.Control
          rows={rows}
          disabled={disabled}
          as={as}
          type={type || "text"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          className={`${className} focus-ring focus-ring-success border-success-subtle`}
        />
      </Form.Group>
    </>
  );
};

export default UserInput;
