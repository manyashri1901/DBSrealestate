import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api.js";
import "./Signup.css"; // ✅ separate CSS file

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", form);
      alert("Signup successful. Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Sign Up</h2>
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            name="name"
            className="form-input"
            placeholder="Name"
            onChange={handleChange}
            required
          />
          <input
            name="email"
            className="form-input"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            className="form-input"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          <button className="auth-btn" type="submit">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
