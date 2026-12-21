import { useState } from 'react'
import Studentform from './Component/Studentform'
import StudentList from './Component/StudentList'
import './App.css'

const App = () => {
  const [students, setStudents] = useState([])
  const [editingStudent, setEditingStudent] = useState(null)
  const [statusMessage, setStatusMessage] = useState('')

  const saveStudent = (student) => {
    if (student.id !== undefined) {
      setStudents((currentStudents) =>
        currentStudents.map((currentStudent) =>
          currentStudent.id === student.id ? student : currentStudent
        )
      )
      setEditingStudent(null)
      setStatusMessage('Student updated successfully')
      return
    }

    setStudents((currentStudents) => {
      const nextId = currentStudents.reduce(
        (largestId, currentStudent) => Math.max(largestId, currentStudent.id),
        0
      ) + 1
      return [...currentStudents, { ...student, id: nextId }]
    })
    setStatusMessage('Registration successful')
  }

  const editStudent = (student) => {
    setStatusMessage('')
    setEditingStudent(student)
  }

  const cancelEdit = () => {
    setEditingStudent(null)
    setStatusMessage('')
  }

  const deleteStudent = (studentId) => {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId)
    )
    if (editingStudent?.id === studentId) {
      setEditingStudent(null)
    }
  }

  return (
    <main className="form-page">
      <Studentform
        key={editingStudent?.id ?? 'new'}
        editingStudent={editingStudent}
        statusMessage={statusMessage}
        onSaveStudent={saveStudent}
        onClearStatus={() => setStatusMessage('')}
        onCancelEdit={cancelEdit}
      />
      <StudentList
        students={students}
        onEditStudent={editStudent}
        onDeleteStudent={deleteStudent}
      />
    </main>
  )
}

export default App
