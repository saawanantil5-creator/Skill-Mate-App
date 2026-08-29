import express from "express";
import { getUsers, getUserById, updateProfile, getProfile, connectWithUser } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/me", protect, getProfile);
router.get("/:id", getUserById);
router.put("/profile", protect, updateProfile);
router.post("/:id/connect", protect, connectWithUser);

export default router;
