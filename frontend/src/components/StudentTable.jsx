function StudentTable({
  students,
  onDeleteStudent,
  onEditStudent,
  deletingStudentId,
  isAdmin = false
}) {
  return (
    <div className="table-container">
      <h2>Recent Students</h2>

      {students.length === 0 ? (
        <p className="no-students">No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Course</th>
              <th>Status</th>
              {isAdmin && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>{student.course}</td>
                <td>{student.status}</td>

                {isAdmin && (
                  <td className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => onEditStudent(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => onDeleteStudent(student._id)}
                      disabled={deletingStudentId === student._id}
                    >
                      {deletingStudentId === student._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentTable;