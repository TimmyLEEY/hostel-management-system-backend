const express = require("express");
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  assignRoom,
} = require("../controllers/adminStudent.controller");

// Create student
router.post("/", createStudent);

// Get all students
router.get("/", getAllStudents);

// Get single student
router.get("/:id", getStudentById);

// Update student (details only)
router.put("/:id", updateStudent);

// Assign / change room
router.put("/:id/assign-room", assignRoom);

module.exports = router;
