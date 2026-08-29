import asyncHandler from "../utils/asyncHandler.js";
import Skill from "../models/Skill.js";

const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find({}).sort({ popularity: -1, name: 1 });
  res.json({ success: true, count: skills.length, skills });
});

const getSkillByName = asyncHandler(async (req, res) => {
  const skill = await Skill.findOne({ name: new RegExp(req.params.name, "i") });

  if (!skill) {
    res.status(404);
    throw new Error("Skill not found");
  }

  res.json({ success: true, skill });
});

const createSkill = asyncHandler(async (req, res) => {
  const { name, category, description } = req.body;

  const exists = await Skill.findOne({ name: new RegExp(`^${name}$`, "i") });
  if (exists) {
    res.status(400);
    throw new Error("Skill already exists");
  }

  const skill = await Skill.create({ name, category, description });
  res.status(201).json({ success: true, skill });
});

export { getSkills, getSkillByName, createSkill };
