import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../shared/api.js";
import { useAdminAuth } from "../context/adminAuthContext";
import "../styles/manageProperties.css";

export default function ManageProperties() {
  const { auth } = useAdminAuth();
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch properties from backend with admin token
  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/properties", {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setProperties(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [auth]);

  // Delete property
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await api.delete(`/api/properties/${id}`, {
        headers: { Authorization: `Bearer ${auth?.token}` },
      });
      setProperties((prev) => prev.filter((prop) => prop._id !== id));
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to delete property");
    }
  };

  // Edit property
  const handleEdit = (id) => {
    navigate(`/edit-property/${id}`);
  };

  if (loading) return <p>Loading properties...</p>;

  return (
    <div className="manage-properties-container">
      <h2>Manage Properties</h2>
      {error && <p className="error-msg">{error}</p>}
      {properties.length === 0 ? (
        <p>No properties available</p>
      ) : (
        <table className="properties-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Location</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.map((prop) => (
              <tr key={prop._id}>
                <td>{prop.title}</td>
                <td>₹{prop.price}</td>
                <td>{prop.location}</td>
                <td>
                  {prop.image && (
                    <img
                      src={`http://localhost:5000${prop.image}`}
                      alt={prop.title}
                      style={{ width: "100px" }}
                    />
                  )}
                </td>
                <td>
                  <button onClick={() => handleEdit(prop._id)}>Edit</button>
                  <button onClick={() => handleDelete(prop._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
