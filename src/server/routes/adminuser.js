import express from "express";
import {
  getAllUsers,
  updateUserStatus,
  deleteUser,
} from "../controllers/userController.js";
import { protectAdmin } from "../middleware/adminauthMiddleware.js";

const router = express.Router();

// All these routes are protected by the protectAdmin middleware
router.get("/", protectAdmin, getAllUsers);
router.put("/:id/status", protectAdmin, updateUserStatus);
router.delete("/:id", protectAdmin, deleteUser);

export default router;
