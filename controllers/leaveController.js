const Leave = require("../models/Leave");

exports.getLeaves = async (req, res) => {
  const filter = req.user.role === "student" ? { student: req.user._id } : {};
  const leaves = await Leave.find(filter).populate("student", "name room").sort("-createdAt");
  res.json(leaves);
};

exports.createLeave = async (req, res) => {
  try {
    const leave = await Leave.create({ ...req.body, student: req.user._id });
    res.status(201).json(leave);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateLeave = async (req, res) => {
  const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!leave) return res.status(404).json({ message: "Leave request not found" });
  res.json(leave);
};
