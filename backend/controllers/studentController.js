const Student = require("../models/Student");

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const addStudent = async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);

    res.status(201).json({
      message: "Student added successfully",
      student: newStudent
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This email address is already registered"
      });
    }

    res.status(400).json({
      message: error.message
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { name, email, age, gender, course, status } = req.body || {};

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, gender, course, status },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: updatedStudent
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This email address is already registered"
      });
    }

    res.status(400).json({
      message: error.message
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(
      req.params.id
    );

    if (!deletedStudent) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json({
      message: "Student deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

module.exports = {
  getAllStudents,
  addStudent,
  updateStudent,
  deleteStudent
};