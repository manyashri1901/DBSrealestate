import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../shared/api.js"; // This file is important!
import { useAdminAuth } from "../context/adminAuthContext";
import "../styles/adminLogin.css"; 

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAdminAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // This URL is correct for your admin app
      const res = await api.post("/api/admin/login", { email, password });

      // This role check is correct
      if (res.data?.role !== "admin") { 
        setError("You are not authorized as an admin");
        setLoading(false);
        return;
      }

      // This login call is correct
      login(res.data); // Store the admin data (which includes the token)
      navigate("/dashboard");

    } catch (err) {
      // "Login failed" is coming from here!
      console.error("Login API request failed:", err);

      // Check the error response.
      // If the backend sent a custom message like "Invalid credentials", use it.
      const backendMessage = err.response?.data?.message;
      setError(backendMessage || "Login failed. Please check credentials or network.");
    } finally {
      setLoading(false);
    }
  };
  

  // Auto clear error after 3 seconds
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  return (
    <div className="admin-login-container">
      <h2>Admin Login</h2>
      <form className="admin-login-form" onSubmit={handleSubmit}>
        {error && <p className="error-msg">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
            placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
