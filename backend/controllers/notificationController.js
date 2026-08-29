import asyncHandler from "../utils/asyncHandler.js";
import Notification from "../models/Notification.js";

const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });

  res.json({ success: true, count: notifications.length, notifications });
});

const markNotificationRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error("Notification not found");
  }

  notification.isRead = true;
  await notification.save();

  res.json({ success: true, notification });
});

export { getNotifications, markNotificationRead };
