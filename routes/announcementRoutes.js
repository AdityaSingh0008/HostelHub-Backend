const express = require("express");
const router = express.Router();
const { getAnnouncements, createAnnouncement } = require("../controllers/announcementController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, getAnnouncements);
router.post("/", protect, authorize("admin", "warden"), createAnnouncement);

module.exports = router;
