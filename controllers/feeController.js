const Fee = require("../models/Fee");

exports.getFees = async (req, res) => {
  const filter = req.user.role === "student" ? { student: req.user._id } : {};
  const fees = await Fee.find(filter).populate("student", "name studentId room").sort("-createdAt");
  res.json(fees);
};

exports.createFee = async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateFee = async (req, res) => {
  const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!fee) return res.status(404).json({ message: "Fee record not found" });
  res.json(fee);
};

exports.getFeeStats = async (req, res) => {
  const fees = await Fee.find();
  const paid = fees.filter((f) => f.status === "PAID").reduce((s, f) => s + f.amountPaid, 0);
  const pending = fees.filter((f) => f.status !== "PAID").reduce((s, f) => s + f.monthlyFee, 0);
  res.json({ totalPaid: paid, totalPending: pending });
};
