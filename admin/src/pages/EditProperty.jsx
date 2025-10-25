import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../shared/api.js";
import { useAdminAuth } from "../context/adminAuthContext.jsx";
import "../styles/addProperty.css"; // reuse same styles

export default function EditProperty() {
  const { id } = useParams();
  const { auth } = useAdminAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await api.get(`/api/properties/${id}`, {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        });
        setTitle(res.data.title);
        setPrice(res.data.price);
        setLocation(res.data.location);
        setExistingImage(res.data.image || "");
      } catch (err) {
        console.error(err);
        setError("Failed to fetch property details");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id, auth]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("price", price);
      formData.append("location", location);
      if (image) formData.append("image", image);

      await api.put(`/api/properties/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${auth?.token}`,
        },
      });

      setSuccess("Property updated successfully!");
      setImage(null);

      navigate("/manage-properties"); // go back after edit
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to update property");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading property...</p>;

  return (
    <div className="add-property-container">
      <h2>Edit Property</h2>
      <form onSubmit={handleSubmit} className="add-property-form">
        {error && <p className="error-msg">{error}</p>}
        {success && <p className="success-msg">{success}</p>}

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <p>Existing Image:</p>
        {existingImage ? (
          <img
            src={`http://localhost:5000${existingImage}`}
            alt="property"
            style={{ width: "150px", marginBottom: "10px" }}
          />
        ) : (
          <p>No image uploaded</p>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Property"}
        </button>
      </form>
    </div>
  );
}
