import React from "react";
import Hero from "../components/Hero";
import PropertyList from "./PropertyList";
import "./HomePage.css"; // ✅ import CSS

const HomePage = () => {
  return (
    <div className="home-page">
      <Hero />

      <div className="home-container">
        <h2 className="home-title">Featured Properties</h2>

        {/* PropertyList shows properties with filters, search, min/max, etc. */}
        <PropertyList />
      </div>
    </div>
  );
};

export default HomePage;
