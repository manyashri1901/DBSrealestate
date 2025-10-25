// src/routes/AdminProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../context/adminAuthContext.jsx";

export const AdminProtectedRoute = ({ children }) => {
  const { auth, loading } = useAdminAuth();

  // Show loading while auth is being checked
  if (loading) {
    // You can make this a more complex loading spinner component
    return <p>Loading...</p>;
  }

  // Redirect to admin login if not authenticated
  if (!auth) {
    return <Navigate to="/admin-login" replace />;
  }

  // Otherwise render the protected page
  return children;
};