import React from 'react'
import { useState } from 'react'

const emptyStudent = {
  Name: '',
  Age: '',
  Gender: '',
  Course: '',
  Email: ''
}

const Studentform = ({
  editingStudent,
  statusMessage,
  onSaveStudent,
  onClearStatus,
  onCancelEdit
}) => {
  const [student, setstudent] = useState(editingStudent || emptyStudent)

  const [error, seterror] = useState({})

  const HandleChange = e => {
    const { name, value, checked, type } = e.target

    setstudent((currentStudent) => ({
      ...currentStudent,
      [name]: type === 'checkbox' ? checked : value
    }))

    seterror((currentErrors) => ({
      ...currentErrors,
      [name]: ''
    }))
  }

  const validation = () =>{
    const newError = {}

     if (!student.Name.trim()) {
      newError.Name = 'Please Enter Your Name'
    }

    if (!student.Age) {
      newError.Age = 'Please Enter Your Age'
    } else if (Number(student.Age) < 18 || Number(student.Age) > 30) {
      newError.Age = 'Age must be between 18 and 30'
    }

    if (!student.Gender) {
      newError.Gender = 'Please Select Your Gender'
    }

    if (!student.Course) {
      newError.Course = 'Please Select Your Course'
    }

    if (!student.Email.trim()) {
      newError.Email = 'Please Enter Your Email'
    }

    return newError
  }

   const HandleSubmit = (e) =>{
      e.preventDefault()     
      onClearStatus()
      
      let validationError = validation()
          seterror(validationError)
      if(Object.keys(validationError).length === 0){
          onSaveStudent(student)
          setstudent(emptyStudent)
      }
   }

  return (
    <>
      <section className="student-card" aria-labelledby="student-form-title">
        <header className="form-header">
          <span className="form-eyebrow">Registration</span>
          <h1 id="student-form-title">{editingStudent ? 'Edit Student' : 'Student Form'}</h1>
          <p>{editingStudent ? 'Update the student details below.' : 'Complete the details below to register.'}</p>
        </header>

        <form onSubmit={HandleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="student-name">Full name</label>
              <input
                id="student-name"
                type="text"
                name="Name"
                value={student.Name}
                onChange={HandleChange}
                placeholder="Enter your name"
                aria-invalid={Boolean(error.Name)}
              />
              {error.Name && <p className="field-error">{error.Name}</p>}
            </div>

            <div className="form-field">
              <label htmlFor="student-age">Age</label>
              <input
                id="student-age"
                type="number"
                name="Age"
                value={student.Age}
                onChange={HandleChange}
                placeholder="Enter your age"
                min="18"
                max="30"
                aria-invalid={Boolean(error.Age)}
              />
              {error.Age && <p className="field-error">{error.Age}</p>}
            </div>

            <fieldset className="form-field gender-field">
              <legend>Gender</legend>
              <div className="radio-group">
                {['Male', 'Female', 'Other'].map((gender) => (
                  <label className="radio-option" key={gender}>
                    <input
                      type="radio"
                      name="Gender"
                      value={gender}
                      checked={student.Gender === gender}
                      onChange={HandleChange}
                    />
                    <span>{gender}</span>
                  </label>
                ))}
              </div>
              {error.Gender && <p className="field-error">{error.Gender}</p>}
            </fieldset>

            <div className="form-field">
              <label htmlFor="student-course">Course</label>
              <select
                id="student-course"
                name="Course"
                value={student.Course}
                onChange={HandleChange}
                aria-invalid={Boolean(error.Course)}
              >
                <option value="">Select a course</option>
                <option value="M.sc it">M.Sc IT</option>
                <option value="Bca">BCA</option>
                <option value="B.sc it">B.Sc IT</option>
              </select>
              {error.Course && <p className="field-error">{error.Course}</p>}
            </div>

            <div className="form-field full-width">
              <label htmlFor="student-email">Email address</label>
              <input
                id="student-email"
                type="email"
                name="Email"
                value={student.Email}
                onChange={HandleChange}
                placeholder="Enter your email"
                aria-invalid={Boolean(error.Email)}
              />
              {error.Email && <p className="field-error">{error.Email}</p>}
            </div>
          </div>

          <div className="form-actions">
            <button className="submit-button" type="submit">
              {editingStudent ? 'Save changes' : 'Submit registration'}
            </button>
            {editingStudent && (
              <button className="cancel-button" type="button" onClick={onCancelEdit}>
                Cancel edit
              </button>
            )}
          </div>
          {statusMessage && <p className="success-message" role="status">{statusMessage}</p>}
        </form>
      </section>
    </>
  )
}

export default Studentform
