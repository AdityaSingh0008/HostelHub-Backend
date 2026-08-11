const Visitor = require("../models/Visitor");

exports.getVisitors = async (req, res) => {
  const filter = req.user.role === "student" ? { student: req.user._id } : {};
  const visitors = await Visitor.find(filter).populate("student", "name room").sort("-createdAt");
  res.json(visitors);
};

exports.createVisitor = async (req, res) => {
  try {
    const visitor = await Visitor.create({ ...req.body, student: req.user._id });
    res.status(201).json(visitor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateVisitor = async (req, res) => {
  const visitor = await Visitor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!visitor) return res.status(404).json({ message: "Visitor record not found" });
  res.json(visitor);
};
