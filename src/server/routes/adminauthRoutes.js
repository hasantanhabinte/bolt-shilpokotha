import express from "express";
import { adminLogin } from "../controllers/adminauthController.js";

const router = express.Router();

/**
 * @route   POST /api/auth/admin/login
 * @desc    Admin login & get token
 * @access  Public (Gatekept by role check inside controller)
 */
router.post("/login", adminLogin);

export default router;
