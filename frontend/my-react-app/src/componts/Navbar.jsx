import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        🚆 TrainMS
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Book Ticket</li>
        <li>PNR Status</li>
        <li>Train Schedule</li>
        <li>My Bookings</li>
        <li>Contact</li>
      </ul>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="register-btn">Register</button>
      </div>

    </nav>
  );
}

export default Navbar;