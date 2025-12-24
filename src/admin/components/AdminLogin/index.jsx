import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, ShieldCheck, Loader2 } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Redirect if already logged in as Admin
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    // CHANGE: Check for role instead of just a boolean flag
    if (
      userInfo &&
      (userInfo.role === "admin" || userInfo.role === "super-admin")
    ) {
      navigate("/admindashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // CHANGE: Ensure this points to your unified login route or your specific admin login route
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      if (response.status === 200) {
        const { token, user } = response.data;

        // CHANGE: Check if the user has permission to enter the admin panel
        const allowedRoles = ["admin", "super-admin", "editor"];

        if (!allowedRoles.includes(user.role?.toLowerCase())) {
          setError("Access Denied: You do not have admin privileges.");
          setIsLoading(false);
          return;
        }

        // NEW LOGIC: Check if account is active (matching your new schema)
        if (user.status !== "Active") {
          setError("Your account is currently inactive or banned.");
          setIsLoading(false);
          return;
        }

        const adminData = {
          ...user,
          token,
          isAdmin: true, // Legacy flag for older components
        };

        // Save session
        localStorage.setItem("userInfo", JSON.stringify(adminData));
        localStorage.setItem("adminToken", token);

        navigate("/admindashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid Admin credentials or server error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // ... (Your existing JSX code remains the same as it is purely UI)
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      {/* UI remains identical to your design */}
    </div>
  );
};

export default AdminLogin;
