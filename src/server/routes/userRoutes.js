import express from "express";
import {
  getAllUsers,
  updateUserStatus,
  deleteUser,
} from "../controllers/userController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Matches: GET /api/users (Admin Only)
router.get("/", protectAdmin, getAllUsers);

// Matches: PUT /api/users/:id/status
router.put("/:id/status", protectAdmin, updateUserStatus);

// Matches: DELETE /api/users/:id
router.delete("/:id", protectAdmin, deleteUser);

export default router;
