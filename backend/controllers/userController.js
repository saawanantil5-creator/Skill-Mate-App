import asyncHandler from "../utils/asyncHandler.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password").populate("projects", "title status");

  res.json({ success: true, count: users.length, users });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password").populate("projects", "title status");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json({ success: true, user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const fields = [
    "name",
    "username",
    "bio",
    "course",
    "college",
    "year",
    "location",
    "github",
    "linkedin",
    "portfolio",
    "skills",
    "interests",
    "availability",
    "avatar",
  ];

  fields.forEach((field) => {
    if (req.body[field] !== undefined) user[field] = req.body[field];
  });

  const updatedUser = await user.save();

  res.json({
    success: true,
    user: updatedUser,
  });
});

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json({ success: true, user });
});

const connectWithUser = asyncHandler(async (req, res) => {
  const targetUserId = req.params.id;

  if (targetUserId === req.user._id.toString()) {
    res.status(400);
    throw new Error("You cannot connect with yourself");
  }

  const targetUser = await User.findById(targetUserId);
  if (!targetUser) {
    res.status(404);
    throw new Error("User not found");
  }

  const currentUser = await User.findById(req.user._id);

  if (!currentUser.connections.includes(targetUserId)) {
    currentUser.connections.push(targetUserId);
    targetUser.connections.push(currentUser._id);
    await currentUser.save();
    await targetUser.save();

    await Notification.create({
      user: targetUserId,
      type: "connection",
      title: "New connection",
      message: `${currentUser.name} connected with you on SkillMate`,
      link: `/profile/${currentUser._id}`,
    });
  }

  res.json({
    success: true,
    message: "Connection created successfully",
    connections: currentUser.connections,
  });
});

export { getUsers, getUserById, updateProfile, getProfile, connectWithUser };
