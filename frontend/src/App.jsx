
import { useState , useEffect} from 'react';
import axios from "axios";
import './App.css';

const API_URL = "http://localhost:5000/api/students";

import Navbar from './components/Navbar';
import StatsCard from './components/StatsCard';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingStudentId, setDeletingStudentId] = useState(null);
  const [actionError, setActionError] = useState("");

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

  function handleCancelEdit() {
    setEditingStudent(null);
  }

  useEffect(() => {
  async function fetchStudents() {
    try {
      setLoading(true);

      const response = await axios.get(API_URL);

      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      setError("Failed to load students. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  fetchStudents();
}, []);

const handleAddStudent = async (studentData) => {
  try {
    setIsSubmitting(true);
    setError("");

    const response = await axios.post(API_URL, studentData);

    // Get the student saved in MongoDB
    const savedStudent = response.data.student;

    // Add the saved student to React state
    setStudents((currentStudents) => [
      ...currentStudents,
      savedStudent
    ]);

    return true;

  } catch (error) {
    console.error("Error adding student:", error);

    setError(
      error.response?.data?.message || "Failed to add student"
    );

    return false;

  } finally {
    setIsSubmitting(false);
  }
};

const handleUpdateStudent = async (id, updatedData) => {
  try {
    setIsSubmitting(true);
    setError("");

    const response = await axios.put(
      `${API_URL}/${id}`,
      updatedData
    );

    const updatedStudent = response.data.student;

    // Update the student in React state
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student._id === id ? updatedStudent : student
      )
    );

    setEditingStudent(null);

    return true;

  } catch (error) {
    console.error("Error updating student:", error);

    setError(
      error.response?.data?.message || "Failed to update student"
    );

    return false;

  } finally {
    setIsSubmitting(false);
  }
};


const handleDeleteStudent = async (id) => {
  try {
    setDeletingStudentId(id);
    setActionError("");

    // Send DELETE request to backend
    await axios.delete(`${API_URL}/${id}`);

    // Remove deleted student from React state
    setStudents((currentStudents) =>
      currentStudents.filter(
        (student) => student._id !== id
      )
    );

    if (editingStudent && editingStudent._id === id) {
      setEditingStudent(null);
    }

    return true;

  } catch (error) {
    console.error("Error deleting student:", error);

    setActionError(
      error.response?.data?.message || "Failed to delete student"
    );

    return false;

  } finally {
    setDeletingStudentId(null);
  }
};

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
        
        {loading && <p>Loading students...</p>}

        {error && <p>{error}</p>}

        {actionError && <p>{actionError}</p>}

        {!loading && (
          <StudentTable
            students={filteredStudents}
            onDeleteStudent={handleDeleteStudent}
            onEditStudent={handleEditStudent}
          />
        )}
      </main>
    </div>
  );
}

export default App;
