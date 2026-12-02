const express = require("express");

const app = express();
app.use(express.json())

const PORT = 5000;

// Temporary student data
const students = [
  {
    id: 1,
    name: "Kamal Perera",
    email: "kamal@gmail.com",
    course: "Computer Science"
  },
  {
    id: 2,
    name: "Nimal Silva",
    email: "nimal@gmail.com",
    course: "Data Science"
  },
  {
    id: 3,
    name: "Amali Fernando",
    email: "amali@gmail.com",
    course: "IT"
  }
];

app.post("/api/students", (req, res) => {
  const { name, email, course } = req.body;

  // Check required fields
  if (!name || !email || !course) {
    return res.status(400).json({
      message: "Name, email and course are required"
    });
  }

  const newStudent = {
    id: Date.now(),
    name,
    email,
    course
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});

// GET API - Get all students
app.get("/api/students", (req, res) => {
  res.status(200).json(students);
});

// Home route
app.get("/", (req, res) => {
  res.send("Student Management Backend is Running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});