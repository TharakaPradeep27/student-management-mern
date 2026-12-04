import API from "./api";

// GET all students
export const getStudents = () => {
  return API.get("/students");
};

// ADD student
export const addStudent = (studentData) => {
  return API.post("/students", studentData);
};

// UPDATE student
export const updateStudent = (id, studentData) => {
  return API.put(`/students/${id}`, studentData);
};

// DELETE student
export const deleteStudent = (id) => {
  return API.delete(`/students/${id}`);
};