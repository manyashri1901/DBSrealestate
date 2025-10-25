import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

const Header = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="header-logo">
          RealEstate Pro
        </Link>

        <nav className="header-nav">
          <Link to="/">Home</Link>
          <Link to="/properties">Properties</Link>

          {auth ? (
            <>
              <span className="header-username">
                Hello, {auth?.user?.name || "User"}
              </span>

              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="signup-btn">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
