import { useState, useEffect } from "react";

function StudentForm({
  onAddStudent,
  onUpdateStudent,
  editingStudent,
  onCancelEdit
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    course: "",
    status: "Active"
  });

  // Load selected student's data when editing
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        age: editingStudent.age,
        gender: editingStudent.gender,
        course: editingStudent.course,
        status: editingStudent.status
      });
    } else {
      setFormData({
        name: "",
        email: "",
        age: "",
        gender: "",
        course: "",
        status: "Active"
      });
    }
  }, [editingStudent]);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    if (editingStudent) {
      const updatedStudent = {
        ...editingStudent,
        ...formData,
        age: Number(formData.age)
      };

      onUpdateStudent(updatedStudent);
    } else {
      const newStudent = {
        id: Date.now(),
        ...formData,
        age: Number(formData.age)
      };

      onAddStudent(newStudent);
    }

    // Reset form
    setFormData({
      name: "",
      email: "",
      age: "",
      gender: "",
      course: "",
      status: "Active"
    });
  }

  return (
    <div className="student-form-container">
      <h2>{editingStudent ? "Edit Student" : "Add New Student"}</h2>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <select
          name="course"
          value={formData.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Data Science">Data Science</option>
          <option value="IT">IT</option>
          <option value="Software Engineering">Software Engineering</option>
        </select>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="cancel-btn"
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;