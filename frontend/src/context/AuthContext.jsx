import React, { useState, useEffect, useContext, createContext } from "react";

// 1. Create the Auth Context
const AuthContext = createContext(null);

// 2. Create the Auth Provider Component
export const AuthProvider = ({ children }) => {
  // 3. The state to hold the authentication data (user info + token)
  const [auth, setAuth] = useState(null);

  // 4. Check localStorage when the app first loads
  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parsedData = JSON.parse(data);
      // We set the auth state to what we found in localStorage
      setAuth(parsedData);
    }
  }, []); // The empty array [] means this effect runs only ONCE

  // 5. The login function
  const login = (authData) => {
    // This authData object (e.g., { user, token }) comes from your backend
    setAuth(authData);
    localStorage.setItem("auth", JSON.stringify(authData));
  };

  // 6. The logout function
  const logout = () => {
    setAuth(null);
    localStorage.removeItem("auth");
  };

  // 7. Pass the auth state and functions to all children components
  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 8. Create a custom hook to easily use the context
export const useAuth = () => {
  return useContext(AuthContext);
};