// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { auth } = useAuth();

  if (!auth) {
    // Redirect unauthenticated users to login
    return <Navigate to="/login" replace />;
  }

  return children; // Render children if logged in
}
