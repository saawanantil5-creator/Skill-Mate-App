import asyncHandler from "../utils/asyncHandler.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

const getMessages = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  const messages = await Message.find({
    $or: [
      { sender: req.user._id, receiver: userId },
      { sender: userId, receiver: req.user._id },
    ],
  }).sort({ createdAt: 1 });

  res.json({ success: true, messages });
});

const sendMessage = asyncHandler(async (req, res) => {
  const { receiverId, content } = req.body;

  const receiver = await User.findById(receiverId);
  if (!receiver) {
    res.status(404);
    throw new Error("Receiver not found");
  }

  const message = await Message.create({
    sender: req.user._id,
    receiver: receiverId,
    content,
  });

  res.status(201).json({ success: true, message });
});

export { getMessages, sendMessage };
