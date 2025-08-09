import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-list">
        <li className="navbar-item">
          <Link to="/" className="navbar-link">
            Home
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/profile" className="navbar-link">
            Personal-account
          </Link>
        </li>
        <li className="navbar-item">
          <Link to="/schedule" className="navbar-lin">
            Schedule
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
