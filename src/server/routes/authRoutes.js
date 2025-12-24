import express from "express";
import { login, signup } from "../controllers/authController.js";

const router = express.Router();

// 1. Log to confirm this file is actually being loaded
console.log("Auth Router initialized");

// 2. Define routes WITHOUT the /api/auth prefix
router.post("/signup", signup);
router.post("/login", login);

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Logged out successfully" });
});

export default router;
