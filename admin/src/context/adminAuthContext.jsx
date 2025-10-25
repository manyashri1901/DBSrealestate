import React, { createContext, useContext, useState, useEffect } from "react";

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load auth from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("adminAuth");
      if (stored) {
        const parsed = JSON.parse(stored);
        // Normalize: ensure role and token exist
        setAuth({
          role: parsed.role || "admin",
          token: parsed.token || null,
          email: parsed.email || "",
        });
      }
    } catch (err) {
      console.error("Failed to parse adminAuth from localStorage", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Login: normalize object before storing
  const login = (adminData) => {
    const normalized = {
      role: adminData.role || "admin",
      token: adminData.token || null,
      email: adminData.email || "",
    };
    localStorage.setItem("adminAuth", JSON.stringify(normalized));
    setAuth(normalized);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("adminAuth");
    setAuth(null);
  };

  return (
    <AdminAuthContext.Provider value={{ auth, login, logout, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

// Hook to use admin auth
export const useAdminAuth = () => useContext(AdminAuthContext);
