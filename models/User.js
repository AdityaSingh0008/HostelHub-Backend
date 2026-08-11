const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    phone: { type: String },
    role: {
      type: String,
      enum: ["admin", "warden", "staff", "student"],
      default: "student",
    },
    // student-specific fields
    studentId: { type: String },
    course: { type: String },
    year: { type: Number },
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    bedNumber: { type: String },
    feeStatus: { type: String, enum: ["PAID", "PENDING", "OVERDUE"], default: "PENDING" },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
