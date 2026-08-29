import express from "express";
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  joinProject,
  getRecommendedProjects,
} from "../controllers/projectController.js";
import protect from "../middleware/authMiddleware.js";
import { projectValidation } from "../utils/validators.js";
import { validationResult } from "express-validator";

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

router.get("/", getProjects);
router.get("/recommended", protect, getRecommendedProjects);
router.get("/:id", getProjectById);
router.post("/", protect, projectValidation, validate, createProject);
router.put("/:id", protect, projectValidation, validate, updateProject);
router.post("/:id/join", protect, joinProject);

export default router;
