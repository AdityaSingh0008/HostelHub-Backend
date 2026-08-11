const express = require("express");
const router = express.Router();
const { getRooms, getRoom, createRoom, updateRoom, deleteRoom, getStats } = require("../controllers/roomController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, getRooms);
router.get("/stats", protect, getStats);
router.get("/:id", protect, getRoom);
router.post("/", protect, authorize("admin", "warden"), createRoom);
router.put("/:id", protect, authorize("admin", "warden"), updateRoom);
router.delete("/:id", protect, authorize("admin", "warden"), deleteRoom);

module.exports = router;
