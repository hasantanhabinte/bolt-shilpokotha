import React from "react";
import { Navigate } from "react-router-dom";

// We use { children } here so it acts as a direct wrapper
const AdminRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Improved check: looks for isAdmin boolean OR specific role strings
  const isAdmin =
    userInfo &&
    (userInfo.isAdmin === true ||
      userInfo.role?.toLowerCase() === "admin" ||
      userInfo.role?.toLowerCase() === "super-admin");

  // If validation fails, redirect to admin login
  if (!isAdmin) {
    return <Navigate to="/adminlogin" replace />;
  }

  // If validation passes, render the protected component (children)
  return children;
};

export default AdminRoute;
