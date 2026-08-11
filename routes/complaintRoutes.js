const express = require("express");
const router = express.Router();
const { getComplaints, createComplaint, updateComplaint } = require("../controllers/complaintController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, getComplaints);
router.post("/", protect, createComplaint);
router.put("/:id", protect, authorize("admin", "warden", "staff"), updateComplaint);

module.exports = router;
