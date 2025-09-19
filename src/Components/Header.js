import React from "react";
import "./Header.css";

function Header({ OnMenuSelect }) {
  return (
    <div className="app-header">
      <span className="header-title">Code Malayalam</span>
      <span onClick={() => OnMenuSelect("home")}>Home</span>
      <span onClick={() => OnMenuSelect("usage")}>Usage</span>
      <span onClick={() => OnMenuSelect("about")}>About</span>
      <span onClick={() => OnMenuSelect("contact")}>Contact</span>
    </div>
  );
}

export default Header;
