const Complaint = require("../models/Complaint");

exports.getComplaints = async (req, res) => {
  const filter = req.user.role === "student" ? { student: req.user._id } : {};
  const complaints = await Complaint.find(filter)
    .populate("student", "name room")
    .populate("assignedTo", "name")
    .sort("-createdAt");
  res.json(complaints);
};

exports.createComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.create({ ...req.body, student: req.user._id });
    res.status(201).json(complaint);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateComplaint = async (req, res) => {
  const complaint = await Complaint.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!complaint) return res.status(404).json({ message: "Complaint not found" });
  res.json(complaint);
};
