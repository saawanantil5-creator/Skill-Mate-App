import asyncHandler from "../utils/asyncHandler.js";
import Project from "../models/Project.js";
import User from "../models/User.js";
import calculateMatch from "../utils/calculateMatch.js";

const getProjects = asyncHandler(async (req, res) => {
  const { category, skill } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (skill) filter.requiredSkills = { $in: [skill] };

  const projects = await Project.find(filter)
    .populate("owner", "name username avatar skills")
    .populate("members", "name username avatar")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: projects.length, projects });
});

const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate("owner", "name username avatar")
    .populate("members", "name username avatar skills");

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  project.views += 1;
  await project.save();

  res.json({ success: true, project });
});

const createProject = asyncHandler(async (req, res) => {
  const { title, description, category, requiredSkills, maxTeamSize, projectLink, tags } = req.body;

  const project = await Project.create({
    title,
    description,
    category,
    requiredSkills,
    maxTeamSize,
    projectLink,
    tags: tags || [],
    owner: req.user._id,
    members: [req.user._id],
  });

  await User.findByIdAndUpdate(req.user._id, {
    $push: { projects: project._id },
  });

  res.status(201).json({ success: true, project });
});

const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  if (project.owner.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("You are not allowed to update this project");
  }

  const allowedFields = ["title", "description", "category", "requiredSkills", "maxTeamSize", "projectLink", "tags", "status"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) project[field] = req.body[field];
  });

  const updatedProject = await project.save();
  res.json({ success: true, project: updatedProject });
});

const joinProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  if (project.members.includes(req.user._id)) {
    res.status(400);
    throw new Error("You are already a member of this project");
  }

  if (project.members.length >= project.maxTeamSize) {
    res.status(400);
    throw new Error("Project team is full");
  }

  project.members.push(req.user._id);
  await project.save();

  await User.findByIdAndUpdate(req.user._id, {
    $push: { projects: project._id },
  });

  res.json({ success: true, message: "Joined project successfully", project });
});

const getRecommendedProjects = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const projects = await Project.find({ status: "open" }).populate("owner", "name skills");

  const scoredProjects = projects.map((project) => ({
    ...project.toObject(),
    matchScore: calculateMatch(user.skills, project.requiredSkills),
  }));

  const sortedProjects = scoredProjects.sort((a, b) => b.matchScore - a.matchScore);

  res.json({ success: true, projects: sortedProjects });
});

export { getProjects, getProjectById, createProject, updateProject, joinProject, getRecommendedProjects };
