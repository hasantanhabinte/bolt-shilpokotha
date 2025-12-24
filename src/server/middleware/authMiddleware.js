import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protectAdmin = async (req, res, next) => {
  let token;

  // 1. Check for token in Cookies OR Authorization Header (Bearer token)
  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (token) {
    try {
      // 2. Verify the token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 3. Get user from database (exclude password for security)
      req.user = await User.findById(decoded.id).select("-password");

      // 4. Check for 'admin' role (matching your userSchema)
      if (
        req.user &&
        (req.user.role === "admin" || req.user.role === "super-admin")
      ) {
        next(); // Authorized! Move to the next function
      } else {
        res.status(403).json({
          message:
            "Access Denied: You do not have permission to view this resource.",
        });
      }
    } catch (error) {
      console.error("Auth Middleware Error:", error.message);
      res
        .status(401)
        .json({ message: "Not authorized, session expired or invalid token" });
    }
  } else {
    res
      .status(401)
      .json({ message: "Not authorized, please log in as an admin" });
  }
};
