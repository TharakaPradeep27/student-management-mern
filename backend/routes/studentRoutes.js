const express = require("express");
const router = express.Router();

const {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All logged-in users can view students
router.get("/", protect, getAllStudents);

// Only admins can add students
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  addStudent
);

// Only admins can update students
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateStudent
);

// Only admins can delete students
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteStudent
);

module.exports = router;