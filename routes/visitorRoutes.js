const express = require("express");
const router = express.Router();
const { getVisitors, createVisitor, updateVisitor } = require("../controllers/visitorController");
const { protect } = require("../middleware/auth");

router.get("/", protect, getVisitors);
router.post("/", protect, createVisitor);
router.put("/:id", protect, updateVisitor);

module.exports = router;
