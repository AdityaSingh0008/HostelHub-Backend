const Announcement = require("../models/Announcement");

exports.getAnnouncements = async (req, res) => {
  const announcements = await Announcement.find().sort("-createdAt");
  res.json(announcements);
};

exports.createAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(announcement);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
