import express from "express";
import { registerUser, loginUser, getMe, logoutUser } from "../controllers/authController.js";
import protect from "../middleware/authMiddleware.js";
import { registerValidation, loginValidation } from "../utils/validators.js";
import { validationResult } from "express-validator";

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

router.post("/register", registerValidation, validate, registerUser);
router.post("/login", loginValidation, validate, loginUser);
router.get("/me", protect, getMe);
router.post("/logout", protect, logoutUser);

export default router;
