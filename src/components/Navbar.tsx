import React from "react";
import { Link, NavLink } from "react-router-dom";

const linkStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  marginRight: 16,
};

export default function Navbar() {
  return (
    <nav style={{ background: "#1976d2", padding: "12px 16px" }}>
      {}
      <Link to="/trangchu" style={{ ...linkStyle, fontWeight: 700 }}>
        Trang chủ
      </Link>
      <NavLink to="/bai1" style={linkStyle}>Bài 1</NavLink>
      <NavLink to="/bai2" style={linkStyle}>Bài 2</NavLink>
      <NavLink to="/bai3" style={linkStyle}>Bài 3</NavLink>
    </nav>
  );
}
