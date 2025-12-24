import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Verify user is logged in AND has an admin-level role
  const isAdmin =
    userInfo && (userInfo.role === "admin" || userInfo.role === "super-admin");

  if (!isAdmin) {
    // If not an admin, send them to the login page
    // Note: I used "/login" because your previous error mentioned path issues
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
