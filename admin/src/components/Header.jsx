import React from "react";
import { Link } from "react-router-dom";
import { useAdminAuth } from "../context/adminAuthContext.jsx"; // ✅ Import context
import "../styles/header.css";

export default function Header() {
  const { auth, logout } = useAdminAuth(); // ✅ Get auth state

  return (
    <header className="admin-header">
      <div className="logo">
        <h1>Real Estate Admin</h1>
      </div>

      <nav className="admin-nav">
        {auth && auth.token ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/manage-properties">Manage Properties</Link>
            <Link to="/add-property">Add Property</Link>
            <button onClick={logout} className="logout-btn">Logout</button>
          </>
        ) : (
          <Link to="/admin-login">Login</Link>
        )}
      </nav>
    </header>
  );
}
