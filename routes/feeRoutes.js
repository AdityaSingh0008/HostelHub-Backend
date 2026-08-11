const express = require("express");
const router = express.Router();
const { getFees, createFee, updateFee, getFeeStats } = require("../controllers/feeController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, getFees);
router.get("/stats", protect, authorize("admin", "warden"), getFeeStats);
router.post("/", protect, authorize("admin", "warden"), createFee);
router.put("/:id", protect, authorize("admin", "warden"), updateFee);

module.exports = router;
