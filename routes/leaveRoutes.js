const express = require("express");
const router = express.Router();
const { getLeaves, createLeave, updateLeave } = require("../controllers/leaveController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, getLeaves);
router.post("/", protect, createLeave);
router.put("/:id", protect, authorize("admin", "warden"), updateLeave);

module.exports = router;
