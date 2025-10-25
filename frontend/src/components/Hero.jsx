import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    // Navigate to properties page with search query in URL
    navigate(`/properties?search=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Find Your Dream Home</h1>
        <p>Search from thousands of properties for sale and rent.</p>
        <div className="hero-search">
          <input
            type="text"
            placeholder="Enter a city, address, or zip code"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
