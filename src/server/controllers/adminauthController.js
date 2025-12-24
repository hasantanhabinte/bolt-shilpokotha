import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find the user (using lowercase to prevent email mismatch)
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "Admin account not found" });
    }

    // 2. NEW: Status Check (Block Banned/Inactive users)
    // This matches your new schema: ["Active", "Inactive", "Banned"]
    if (user.status !== "Active") {
      return res.status(403).json({
        message: `Access denied: Your account is currently ${user.status}`,
      });
    }

    // 3. Strict Role Check
    const allowedRoles = ["admin", "super-admin", "editor"];
    if (!allowedRoles.includes(user.role)) {
      return res
        .status(403)
        .json({ message: "Access Denied: Not an authorized admin" });
    }

    // 4. Password Verification
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 5. NEW: Update lastLogin date
    user.lastLogin = new Date();
    await user.save();

    // 6. Generate Token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 7. Success Response
    res.status(200).json({
      message: "Admin Login Successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status, // Return status to frontend
        isAdmin: true,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
