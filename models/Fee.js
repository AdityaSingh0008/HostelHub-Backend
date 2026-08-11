const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    monthlyFee: { type: Number, required: true },
    amountPaid: { type: Number, default: 0 },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["PAID", "PENDING", "OVERDUE"], default: "PENDING" },
    month: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Fee", feeSchema);
