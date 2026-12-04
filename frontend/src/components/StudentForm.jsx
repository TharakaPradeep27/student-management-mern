import { useState } from "react";

const EMPTY_FORM = {
  name: "",
  email: "",
  age: "",
  gender: "",
  course: "",
  status: "Active"
};

function StudentForm({
  onAddStudent,
  onUpdateStudent,
  editingStudent,
  onCancelEdit,
  isSubmitting = false
}) {
  const [formData, setFormData] = useState(() =>
    editingStudent
      ? {
          name: editingStudent.name,
          email: editingStudent.email,
          age: editingStudent.age,
          gender: editingStudent.gender,
          course: editingStudent.course,
          status: editingStudent.status
        }
      : EMPTY_FORM
  );

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      ...formData,
      age: Number(formData.age)
    };

    const isSuccess = editingStudent
      ? await onUpdateStudent(editingStudent._id, payload)
      : await onAddStudent(payload);

    if (!isSuccess) return;

    setFormData(EMPTY_FORM);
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

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? editingStudent
              ? "Updating..."
              : "Adding..."
            : editingStudent
              ? "Update Student"
              : "Add Student"}
        </button>

        {editingStudent && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="cancel-btn"
            disabled={isSubmitting}
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;
