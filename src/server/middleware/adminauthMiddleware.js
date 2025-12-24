import jwt from "jsonwebtoken";
import User from "../models/userModel.js"; // Import User model to check status

export const protectAdmin = async (req, res, next) => {
  let token = req.headers.authorization;

  if (token && token.startsWith("Bearer")) {
    try {
      token = token.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 1. Fetch the user from DB to check current Status and Role
      const user = await User.findById(decoded.id);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // 2. CHECK STATUS: Prevent login if Banned or Inactive
      if (user.status !== "Active") {
        return res
          .status(403)
          .json({ message: "Account is restricted or inactive" });
      }

      // 3. CHECK ROLE: Allow admin OR super-admin
      const allowedRoles = ["admin", "super-admin", "editor"];
      if (allowedRoles.includes(user.role?.toLowerCase())) {
        req.user = user; // Attach full user object to request
        next();
      } else {
        res
          .status(403)
          .json({ message: "Access denied: Admin permissions required" });
      }
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    res.status(401).json({ message: "No token found" });
  }
};
