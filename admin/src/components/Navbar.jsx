import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/adminAuthContext.jsx";
import "../styles/navbar.css";

export default function Navbar() {
  const { auth, logout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin-login");
  };

  return (
    <nav className="admin-navbar">
      <div className="navbar-logo">
        <Link to="/dashboard">Admin Panel</Link>
      </div>

      {auth && auth.token ? (
        <ul className="navbar-links">
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/manage-properties">Manage Properties</Link>
          </li>
          <li>
            <Link to="/add-property">Add Property</Link>
          </li>
          <li>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </li>
        </ul>
      ) : (
        <ul className="navbar-links">
          <li>
            <Link to="/admin-login">Login</Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
