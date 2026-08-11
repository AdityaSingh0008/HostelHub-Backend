const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    visitorName: { type: String, required: true },
    relationship: { type: String },
    phone: { type: String },
    visitDate: { type: Date, required: true },
    expectedTime: { type: String },
    status: { type: String, enum: ["Expected", "Checked In", "Checked Out"], default: "Expected" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Visitor", visitorSchema);
