import React, { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const userData = {
          id: decoded.sub,
          username: decoded.sub,
          role: decoded.role,
          token: token,
        };
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        return userData;
      } catch (error) {
        localStorage.removeItem("token");
        console.error("Token decoding error:", error);
        return null;
      }
    }
    return null;
  });
  const [loading] = useState(false);

  const login = async (username, password) => {
    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("password", password);

      const response = await api.post("/auth/token", formData);
      const { access_token } = response.data;

      localStorage.setItem("token", access_token);
      api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

      const decoded = jwtDecode(access_token);
      const userData = {
        id: decoded.sub,
        username: decoded.sub,
        role: decoded.role,
        token: access_token,
      };

      setUser(userData);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.detail || "Login failed",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    isTeacher: user?.role === "teacher",
    isStudent: user?.role === "student",
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
