import { useState } from 'react'

const StudentList = ({ students, onEditStudent, onDeleteStudent }) => {
  const [filter, setFilter] = useState('')
  const normalizedFilter = filter.trim().toLowerCase()
  const filteredStudents = students.filter((student) =>
    [student.Name, student.Age, student.Gender, student.Course, student.Email]
      .some((value) => String(value).toLowerCase().includes(normalizedFilter))
  )

  return (
    <section className="student-list-card" aria-labelledby="student-list-title">
      <header className="list-header">
        <div>
          <span className="form-eyebrow">Records</span>
          <h2 id="student-list-title">Student List</h2>
        </div>
        <span className="student-count">
          {filteredStudents.length === students.length
            ? `${students.length} students`
            : `${filteredStudents.length} of ${students.length} students`}
        </span>
      </header>

      {students.length === 0 ? (
        <p className="empty-list">No students registered yet. Submit the form to add one.</p>
      ) : (
        <>
          <label className="filter-field" htmlFor="student-filter">
            Filter students
            <input
              id="student-filter"
              type="search"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Search by name, course, email..."
            />
          </label>

          {filteredStudents.length === 0 ? (
            <p className="empty-list">No students match “{filter}”.</p>
          ) : (
            <div className="table-scroll">
              <table className="student-table">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Age</th>
                    <th scope="col">Gender</th>
                    <th scope="col">Course</th>
                    <th scope="col">Email</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <tr key={student.id}>
                      <td>{index + 1}</td>
                      <td>{student.Name}</td>
                      <td>{student.Age}</td>
                      <td>{student.Gender}</td>
                      <td>{student.Course}</td>
                      <td>{student.Email}</td>
                      <td>
                        <div className="row-actions">
                          <button
                            className="row-button edit-button"
                            type="button"
                            onClick={() => onEditStudent(student)}
                            aria-label={`Edit ${student.Name}`}
                          >
                            Edit
                          </button>
                          <button
                            className="row-button delete-button"
                            type="button"
                            onClick={() => onDeleteStudent(student.id)}
                            aria-label={`Delete ${student.Name}`}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default StudentList
