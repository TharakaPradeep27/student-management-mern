
import './App.css';

import Navbar from './components/Navbar';
import StatsCard from './components/StatsCard';
import StudentTable from './components/StudentTable';

const students = [
  {
    id: 1,
    name: "Kamal Perera",
    email: "kamal@gmail.com",
    course: "Computer Science",
    status: "Active"
  },
  {
    id: 2,
    name: "Nimal Silva",
    email: "nimal@gmail.com",
    course: "Data Science",
    status: "Active"
  },
  {
    id: 3,
    name: "Amali Fernando",
    email: "amali@gmail.com",
    course: "IT",
    status: "Inactive"
  },
  {
    id: 4,
    name: "Sahan Jay",
    email: "sahan@gmail.com",
    course: "Computer Science",
    status: "Active"
  }
];

function App() {
  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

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

        <StudentTable students={students} />
      </main>
    </div>
  );
}

export default App;
