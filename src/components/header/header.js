import React from "react";
import { Link } from "react-router-dom";
import "./header.css";
function Header() {
  return (
    <div className="header">
      <div className="headerContainer container-fluid container-xl">
          <Link to="/" style={{ textDecoration: "none" }}>
            {" "}
            <h1>Smart Health Care</h1>
          </Link>
        <div className="navbar">
          <ul>
            <li>
              <a>HOME</a>
            </li>
            <li>
              <a>ABOUT</a>
            </li>
            <li>
              <a>Services</a>
            </li>
            <li>
              <a>Team</a>
            </li>
            <li>
              <a>BLOG</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header;
