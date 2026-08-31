import React, { useState } from "react";
import NavbarLink from "./NavbarLink";

const link = [
  { href: "/", page: "Home" },
  { href: "/addblog", page: "Add Blog" },
  { href: "/about", page: "About" },
  { href: "/contact", page: "Contact" },
];

const NavLink = ({ className }) => {
  const path = window.location.pathname;

  return (
    <>
      {link.map((item, index) => (
        <NavbarLink
          className={` mb-2 justify-content-center ${path === item.href ? "text-success" : ""}`}
          key={index}
          href={item.href}
          pageName={item.page}
        />
      ))}
    </>
  );
};

export default NavLink;
