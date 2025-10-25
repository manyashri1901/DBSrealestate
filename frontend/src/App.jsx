import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

// --- Layout ---
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

// --- Pages ---
import HomePage from "./pages/HomePage.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import PropertyList from "./pages/PropertyList.jsx";
import PropertyDetails from "./pages/PropertyDetails.jsx";

// --- Protected Route ---
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/properties" element={<PropertyList />} />

          {/* --- Protected Route: Only logged-in users */}
          <Route
            path="/properties/:id"
            element={
              <ProtectedRoute>
                <PropertyDetails />
              </ProtectedRoute>
            }
          />

          {/* --- 404 Page --- */}
          <Route
            path="*"
            element={<h1 className="not-found">404: Page Not Found</h1>}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
