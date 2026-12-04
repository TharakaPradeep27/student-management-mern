
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Student = require("./models/Student");

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.use(express.json());

const PORT = process.env.PORT || 5000;

// GET - Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// POST - Create a student
app.post("/api/students", async (req, res) => {
  try {
    const newStudent = await Student.create(req.body);

    res.status(201).json({
      message: "Student added successfully",
      student: newStudent
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// PUT - Update a student
app.put("/api/students/:id", async (req, res) => {
  try {
    const { name, email, age, gender, course, status } = req.body;

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, gender, course, status },
      { new: true, runValidators: true }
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
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE - Delete a student
app.delete("/api/students/:id", async (req, res) => {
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
});

// Start server after connecting to MongoDB
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
