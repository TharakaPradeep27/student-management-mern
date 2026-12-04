import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "../services/studentService";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";

function getStoredUser() {
  try {
    const rawUser = localStorage.getItem("user");
    if (!rawUser) return null;
    return JSON.parse(rawUser);
  } catch {
    return null;
  }
}

function Dashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingStudentId, setDeletingStudentId] = useState(null);
  const [actionError, setActionError] = useState("");

  const storedUser = getStoredUser();
  const userName = storedUser?.name || "";
  const isAdmin = storedUser?.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const handleAuthError = (err) => {
    if (err?.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
      return true;
    }
    return false;
  };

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
    if (!isAdmin) return;
    setEditingStudent(student);
  }

  function handleCancelEdit() {
    setEditingStudent(null);
  }

  useEffect(() => {
    let isMounted = true;

    async function fetchStudents() {
      try {
        setLoading(true);
        setError("");

        const response = await getStudents();

        if (isMounted) {
          setStudents(response.data);
        }
      } catch (err) {
        console.error("Error fetching students:", err);
        if (err?.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login", { replace: true });
          return;
        }
        if (isMounted) {
          setError("Failed to load students. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchStudents();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleAddStudent = async (studentData) => {
    if (!isAdmin) return false;
    try {
      setIsSubmitting(true);
      setActionError("");

      const response = await addStudent(studentData);
      const savedStudent = response.data.student;

      setStudents((currentStudents) => [
        ...currentStudents,
        savedStudent
      ]);

      return true;
    } catch (err) {
      console.error("Error adding student:", err);
      if (handleAuthError(err)) return false;

      setActionError(
        err.response?.data?.message || "Failed to add student"
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateStudent = async (id, updatedData) => {
    if (!isAdmin) return false;
    try {
      setIsSubmitting(true);
      setActionError("");

      const response = await updateStudent(id, updatedData);
      const updatedStudent = response.data.student;

      setStudents((currentStudents) =>
        currentStudents.map((student) =>
          student._id === id ? updatedStudent : student
        )
      );

      setEditingStudent(null);

      return true;
    } catch (err) {
      console.error("Error updating student:", err);
      if (handleAuthError(err)) return false;

      setActionError(
        err.response?.data?.message || "Failed to update student"
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!isAdmin) return false;
    try {
      setDeletingStudentId(id);
      setActionError("");

      await deleteStudent(id);

      setStudents((currentStudents) =>
        currentStudents.filter((student) => student._id !== id)
      );

      if (editingStudent && editingStudent._id === id) {
        setEditingStudent(null);
      }

      return true;
    } catch (err) {
      console.error("Error deleting student:", err);
      if (handleAuthError(err)) return false;

      setActionError(
        err.response?.data?.message || "Failed to delete student"
      );

      return false;
    } finally {
      setDeletingStudentId(null);
    }
  };

  return (
    <div className="app-container">
      <Navbar userName={userName} onLogout={handleLogout} />

      <main className="dashboard">
        <h1>Dashboard</h1>
        <p className="subtitle">Overview of your student records</p>

        <div className="stats-container">
          <StatsCard title="Total Students" value={totalStudents} />
          <StatsCard title="Active Students" value={activeStudents} />
          <StatsCard title="Courses" value={totalCourses} />
        </div>

        {isAdmin && (
          <StudentForm
            key={editingStudent?._id || "new"}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            editingStudent={editingStudent}
            onCancelEdit={handleCancelEdit}
            isSubmitting={isSubmitting}
          />
        )}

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

        {error && <p className="error-message">{error}</p>}

        {actionError && <p className="error-message">{actionError}</p>}

        {!loading && (
          <StudentTable
            students={filteredStudents}
            onDeleteStudent={handleDeleteStudent}
            onEditStudent={handleEditStudent}
            deletingStudentId={deletingStudentId}
            isAdmin={isAdmin}
          />
        )}
      </main>
    </div>
  );
}

export default Dashboard;
