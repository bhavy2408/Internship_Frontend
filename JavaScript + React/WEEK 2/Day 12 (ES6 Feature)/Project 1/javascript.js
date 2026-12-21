// 1. Add student information.

let students = [
  {
    id: 1,
    name: 'Bhavy',
    age: 19,
    city: 'Surat',
    marks: [85, 90, 80]
  },
  {
    id: 2,
    name: 'Meet',
    age: 20,
    city: 'Ahmedabad',
    marks: [75, 80, 85]
  }
]

//  Calculate total and average marks.

const calculateTotal = (...marks) =>
  marks.reduce((total, mark) => total + mark, 0)

// Calculate Average marks.

const calculateAverage = (...marks) => {
  const total = calculateTotal(...marks)
  return marks.length ? total / marks.length : 0
}

// Calculate grade.

const calculateGrade = average => {
  if (average >= 90) return 'A+'
  if (average >= 80) return 'A'
  if (average >= 70) return 'B'
  if (average >= 60) return 'C'
  if (average >= 35) return 'D'

  return 'Fail'
}

// Display Student

const DisplayStudent = () => {
  const table = document.getElementById('studentTable')
  table.innerHTML = ' '

  students.forEach(students => {
    const { id, name, age, city, marks } = students

    const Total = calculateTotal(...marks)
    const Average = calculateAverage(...marks)
    const Grade = calculateGrade(Average)

    table.innerHTML += `
            <tr>
                 <td>${id}</td>
                <td>${name}</td>
                <td>${age}</td>
                <td>${city}</td>
                <td>${Total}</td>
                <td>${Average.toFixed(2)}</td>
                <td>${Grade}</td>
                 <td>
            <button onclick="deleteStudent(${id})">
                Delete
            </button>
        </td>
            </tr>
        `
  })
}

// Total Student

const updateSummary = () => {
  document.getElementById(
    'totalStudents'
  ).innerText = `Total Students : ${students.length}`

  const classTotal = students.reduce(
    (sum, student) => sum + calculateTotal(...student.marks),
    0
  )
  document.getElementById(
    'classTotal'
  ).innerText = `Total Class Marks : ${classTotal}`
}

const deleteStudent = id => {
  if (!confirm('Are you sure you want to delete this student?')) return

  students = students.filter(student => student.id !== id)

  DisplayStudent()
  updateSummary()
  alert('Student deleted')
}

// Added the Student

const studentform = document.getElementById('studentForm')

studentform.addEventListener('submit', e => {
  e.preventDefault()

  const id = Number(document.getElementById('id').value)
  const Name = document.getElementById('name').value.trim()
  const Age = Number(document.getElementById('age').value)
  const City = document.getElementById('city').value.trim()
  const mark1 = Number(document.getElementById('mark1').value)
  const mark2 = Number(document.getElementById('mark2').value)
  const mark3 = Number(document.getElementById('mark3').value)

  //Validation
  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    !Number.isInteger(Age) ||
    Age <= 0 ||
    !Name ||
    !City ||
    ![mark1, mark2, mark3].every(
      mark => Number.isFinite(mark) && mark >= 0 && mark <= 100
    ) ||
    students.some(student => student.id == id)
  ) {
    console.log('Please enter valid details and a unique Student ID!')
    return
  }

  // New Student

  let NewStudent = {
    id,
    name: Name,
    age: Age,
    city: City,
    marks: [mark1, mark2, mark3]
  }

  students = [...students, NewStudent]

  studentform.reset()

  DisplayStudent()
  updateSummary()
})

DisplayStudent()
updateSummary()
