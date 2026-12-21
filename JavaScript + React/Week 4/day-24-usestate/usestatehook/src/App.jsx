import './App.css'
import { useState } from 'react'

function App () {
  const [count, setcount] = useState(0)
  const [color, setcolor] = useState('white')
  const [password, setpassword] = useState('')
  const [showpassword, setshowpassword] = useState(false)
  const [islogin , setislogin] = useState(false)
  const [student, setstudent] = useState({
    Name: 'Bhavy',
    Age: 19,
    Course: 'Mscit'
  })

  const [subject, setsubject] = useState([
    'HTML',
    'CSS3',
    'JavaScript',
    'React.js'
  ])

  const [newSubject, setnewsubject] = useState('')


  const [quantity , setquantity] = useState(1)

  const [form  , setform] = useState({
    name : "",
    Email : "",
    Password : ""
  })

  const [subbmited , setsubbmited] = useState(false)

  const HandleChange = (e) => {
    const {name , value} = e.target

    setform(prev => ({
      ...prev,
      [name] : value
    }))

    setsubbmited(false)
  }

  const HandleSubmit = (e) =>{
    e.preventDefault()

    if(!form.name || !form.Email || !form.Password){
      alert("Please Fullfill the Details");
      return;
    }
    setsubbmited(true)
  }

  const price = 500;

  const total = price * quantity

  const updateAge = () => {
    setstudent(prev => ({
      ...prev,

      Age: 21
    }))
  }

  const updatecourse = () => {
    setstudent(prev => ({
      ...prev,

      Course: 'Bscit'
    }))
  }

  const Addedsubject = () => {
    if (newSubject.trim() === '') return
    setsubject(prev => [...prev, newSubject])

    setnewsubject('')
  }

  const deleteSubject = index => {
    setsubject(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <main className='app'>
      <h1>Counter Application</h1>

      <p className='count'>Count : {count}</p>

      <div className='actions'>
        <button onClick={() => setcount(count + 1)}>Increase + 1</button>
        <button onClick={() => setcount(count - 1)}>Decrease - 1</button>
        <button onClick={() => setcount(0)}>Reset</button>
      </div>

      <div
        className='card color-card'
        style={{
          background: color
        }}
      >
        <h1>Change Background Color</h1>

        <p>Selected Color : {color}</p>

        <div className='actions'>
          <button onClick={() => setcolor('red')}>Red</button>
          <button onClick={() => setcolor('green')}>Green</button>
          <button onClick={() => setcolor('blue')}>Blue</button>
          <button onClick={() => setcolor('white')}>Reset (White)</button>
        </div>
      </div>

      <div className='card'>
        <h1>Password Visibility</h1>
        <input
          type={showpassword ? 'text' : 'password'}
          placeholder={'Enter Password'}
          value={password}
          onChange={e => setpassword(e.target.value)}
        />

        <button onClick={() => setshowpassword(prev => !prev)}>
          {showpassword ? 'Hide Password' : 'Show Password'}
        </button>
      </div>

      <div className='card'>
        <h1>Student Management</h1>
        <h3>{student.Name}</h3>
        <p>Age : {student.Age}</p>
        <p>Course : {student.Course}</p>

        <div className='actions'>
          <button onClick={updateAge}>Update Age</button>
          <button onClick={updatecourse}>Update Course</button>
        </div>
      </div>

      <div className='card'>
        <h1>Subject Management System</h1>
        <input
          type='text'
          placeholder='Enter Subject '
          value={newSubject}
          onChange={e => setnewsubject(e.target.value)}
        />
        <button onClick={Addedsubject}>Add Subject</button>

        <ul>
          {subject.map((subject, index) => (
            <li key={index}>
              <span>{subject}</span>
              <button onClick={() => deleteSubject(index)}>Delete</button>
            </li>
          ))}
        </ul>

      </div>


      <div className='card'>
          <h1>Login System</h1>

          {
            islogin ? (<h3>Welcome Bhavy</h3>) : (<h3>Please login</h3>)
          }

          <button onClick={()=> setislogin(prev => !prev)}>{islogin ? "logout" : "login"}</button>

      </div>


      <div className='card'>
          <h1>Shoping Cart</h1>

          <h3>Product : T-Shirt</h3>
          <h3>Price : {price} </h3>
          <h3>Quantity : {quantity}</h3>
          <div className='actions'>
            <button onClick={()=>setquantity(prev => Math.max(1,prev -1 ))}>-</button>
            <button onClick={()=>setquantity(prev => prev + 1)}>+</button>
          </div>

          <h2>Total : {total}</h2>
      </div>


      <div className='card registration-card'>
          <h1>Registration Form</h1>
          <form className='registration-form' onSubmit={HandleSubmit}>

            <input type="text"
              name="name"
              placeholder="Enter Your Name"
              value={form.name}
              onChange={HandleChange}
            />

            <br />

            <input type="email"
            name="Email"
              placeholder="Enter your email"
              value={form.Email}
              onChange={HandleChange}
            />
            <br />

            <input type="password"
            name="Password"
              placeholder="Enter Your Password"
              value={form.Password}
              onChange={HandleChange}
            />

            <br />

            <button type="submit">Submit</button>


          </form>

          {
            subbmited && (
              <>
                <h2>Registration Successful!</h2>
                <p>Name : {form.name}</p>
                <p>Email : {form.Email}</p>
              </>
            )
          }

      </div>
    </main>
  )
}

export default App
