const User = require("../models/User");

exports.getStudents = async (req, res) => {
  const students = await User.find({ role: "student" }).populate("room", "roomNumber block").select("-password");
  res.json(students);
};

exports.getStudent = async (req, res) => {
  const student = await User.findById(req.params.id).populate("room").select("-password");
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
};

exports.updateStudent = async (req, res) => {
  const student = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select("-password");
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
};

exports.deleteStudent = async (req, res) => {
  const student = await User.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
};
