import express from "express";
import { getSkills, getSkillByName, createSkill } from "../controllers/skillController.js";

const router = express.Router();

router.get("/", getSkills);
router.get("/:name", getSkillByName);
router.post("/", createSkill);

export default router;
