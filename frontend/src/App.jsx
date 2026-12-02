
import { useState } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import StatsCard from './components/StatsCard';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Kamal Perera",
      email: "kamal@gmail.com",
      age: 22,
      gender: "Male",
      course: "Computer Science",
      status: "Active"
    },
    {
      id: 2,
      name: "Nimal Silva",
      email: "nimal@gmail.com",
      age: 23,
      gender: "Male",
      course: "Data Science",
      status: "Active"
    },
    {
      id: 3,
      name: "Amali Fernando",
      email: "amali@gmail.com",
      age: 21,
      gender: "Female",
      course: "IT",
      status: "Inactive"
    },
    {
      id: 4,
      name: "Sahan Jay",
      email: "sahan@gmail.com",
      age: 24,
      gender: "Male",
      course: "Computer Science",
      status: "Active"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);

  function handleAddStudent(newStudent) {
    setStudents((prevStudents) => [newStudent, ...prevStudents]);
  }

  function handleDeleteStudent(studentId) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId)
    );

    if (editingStudent && editingStudent.id === studentId) {
      setEditingStudent(null);
    }
  }

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCourse =
      selectedCourse === "All" || student.course === selectedCourse;

    return matchesSearch && matchesCourse;
  });

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const courses = [...new Set(students.map((student) => student.course))];

  function handleEditStudent(student) {
    setEditingStudent(student);
  }

  function handleUpdateStudent(updatedStudent) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );

    setEditingStudent(null);
  }

  function handleCancelEdit() {
    setEditingStudent(null);
  }

  return (
    <div className="app-container">
      <Navbar />

      <main className="dashboard">
        <h1>Dashboard</h1>
        <p className="subtitle">Overview of your student records</p>

        <div className="stats-container">
          <StatsCard title="Total Students" value={totalStudents} />
          <StatsCard title="Active Students" value={activeStudents} />
          <StatsCard title="Courses" value={totalCourses} />
        </div>

        <StudentForm
          onAddStudent={handleAddStudent}
          onUpdateStudent={handleUpdateStudent}
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />

        <div className="student-controls">
          <input
            type="text"
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option value="All">All Courses</option>

            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <StudentTable
          students={filteredStudents}
          onDeleteStudent={handleDeleteStudent}
          onEditStudent={handleEditStudent}
        />
      </main>
    </div>
  );
}

export default App;
