import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api.js";
import "./PropertyList.css";


export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const fetchProperties = async () => {
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (location.trim()) params.location = location.trim();
      if (minPrice) params.minPrice = Number(minPrice);
      if (maxPrice) params.maxPrice = Number(maxPrice);
      if (sortOrder) params.sort = sortOrder;
      if (featuredOnly) params.featured = true;

      const res = await api.get("/properties", { params });
      setProperties(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching properties:", err);
      alert(err.response?.data?.message || "Failed to fetch properties");
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  const getImageUrl = (imagePath) =>
    !imagePath ? "/placeholder.jpg" : imagePath.startsWith("http") ? imagePath : `http://localhost:5000${imagePath}`;

  return (
    <div className="property-list-container">
      <form className="filter-bar" onSubmit={handleFilter}>
        <input
          type="text"
          placeholder="Search title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field"
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="input-field"
        />
        <input
          type="number"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          className="input-field"
        />
        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="input-field"
        />
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="input-field"
        >
          <option value="">Sort by Price</option>
          <option value="asc">Low → High</option>
          <option value="desc">High → Low</option>
        </select>
        <label className="featured-checkbox">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={() => setFeaturedOnly(!featuredOnly)}
          />
          Featured Only
        </label>
        <button type="submit" className="btn-apply">
          Apply
        </button>
      </form>

      <div className="property-grid">
        {properties.length === 0 ? (
          <div>No properties found</div>
        ) : (
          properties.map((p) => (
            <div key={p._id} className="property-card">
              <img
                src={getImageUrl(p.image)}
                alt={p.title}
                className="property-image"
              />
              <div className="property-info">
                <h3>{p.title}</h3>
                <p className="location">{p.location}</p>
                <p className="price">₹{p.price?.toLocaleString()}</p>
                {p.featured && <span className="featured-badge">Featured</span>}
                <Link to={`/properties/${p._id}`} className="btn-view">
                  View Details
                </Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
