import './App.css'
import { useEffect, useState } from 'react'

import type { Student } from './Types/Student'

import Header from './Components/Header'
import StudentList from './Components/StudentList'
import StudentForm from './Components/StudentForm'

function App () {
  const [students, setstudents] = useState<Student[]>([])
  const [search, setsearch] = useState<string>('')
  const [editingStudent, seteditingStudent] = useState<Student | null>(null)

  useEffect(() => {
    document.title = 'Student Management System'
  }, [])

  const AddStudent = (studentData: Omit<Student, 'id'>): void => {
    const newStudent: Student = {
      id: Date.now(),
      ...studentData
    }
    setstudents(currentStudents => [...currentStudents, newStudent])
  }

  const DeleteStudent = (id: number): void => {
    setstudents(prev => prev.filter(student => student.id != id))
  }

  const updateStudent = (updateStudent: Student): void => {
    setstudents(prev =>
      prev.map(student =>
        student.id == updateStudent.id ? updateStudent : student
      )
    )
    seteditingStudent(null)
  }

  const filteredStudent = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="app-shell">
      <Header />

      <div className="main-grid">
        <div className="lg:sticky lg:top-6 lg:self-start">
          <StudentForm
            onadd={AddStudent}
            editingStudent={editingStudent}
            onUpdate={updateStudent}
            onCancel={() => seteditingStudent(null)}
          />
        </div>

        <section>
          <div className="search-wrap">
            <input
              className="search-input"
              type='text'
              placeholder='Search student...'
              value={search}
              onChange={e => setsearch(e.target.value)}
            />
          </div>

          <StudentList
            student={filteredStudent}
            onDelete={DeleteStudent}
            onEdit={seteditingStudent}
            editingStudentId={editingStudent?.id ?? null}
          />
        </section>
      </div>

      <p className='total'>Total Students: {students.length}</p>
    </main>
  )
}

export default App
