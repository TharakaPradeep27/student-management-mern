require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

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

// PUT API - Update a student
app.put("/api/students/:id", (req, res) => {

  const studentId = Number(req.params.id);

  const { name, email, course } = req.body;

  // Find the student
  const student = students.find(
    (student) => student.id === studentId
  );

  // Check whether student exists
  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  // Update student information
  student.name = name;
  student.email = email;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully",
    student: student
  });

});

// DELETE API - Delete a student
app.delete("/api/students/:id", (req, res) => {

  const studentId = Number(req.params.id);

  // Find student index
  const studentIndex = students.findIndex(
    (student) => student.id === studentId
  );

  // Check whether student exists
  if (studentIndex === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  // Remove student from array
  students.splice(studentIndex, 1);

  res.status(200).json({
    message: "Student deleted successfully"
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

// Start server after connecting to MongoDB
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();