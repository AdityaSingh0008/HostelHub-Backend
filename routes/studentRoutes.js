const express = require("express");
const router = express.Router();
const { getStudents, getStudent, updateStudent, deleteStudent } = require("../controllers/studentController");
const { protect, authorize } = require("../middleware/auth");

router.get("/", protect, authorize("admin", "warden", "staff"), getStudents);
router.get("/:id", protect, getStudent);
router.put("/:id", protect, authorize("admin", "warden"), updateStudent);
router.delete("/:id", protect, authorize("admin", "warden"), deleteStudent);

module.exports = router;
