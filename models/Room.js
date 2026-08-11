const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, unique: true },
    block: { type: String, required: true },
    floor: { type: Number, required: true },
    roomType: { type: String, enum: ["Single", "Double", "Triple", "Dorm"], default: "Double" },
    capacity: { type: Number, required: true },
    occupiedBeds: { type: Number, default: 0 },
    monthlyFee: { type: Number, required: true },
    status: {
      type: String,
      enum: ["Available", "Partially Occupied", "Full", "Maintenance"],
      default: "Available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
