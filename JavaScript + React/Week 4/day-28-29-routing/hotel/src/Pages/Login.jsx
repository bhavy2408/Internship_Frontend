import React, { useState } from 'react'
import { useAuth } from '../Context/Autocontext';
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [email , setemail] = useState('')
  const [password ,setpassword] = useState('')

  const {login} = useAuth()
  const navigate = useNavigate()
  
  const handelSubmit = (e) =>{
    e.preventDefault()
    if(email === 'admin@gmail.com' && password === '123456'){
      login()
      alert('Login Successfully')
      navigate('/dashboard')
    }else{
      alert('Invalid Email or Password')
    }
  }
  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handelSubmit}>
      <span className="eyebrow">GRAND LUXE HOTEL</span>
      <h1>Welcome back</h1>

      <input type="email"
      placeholder='Enter Email'
      value={email}
      onChange={(e)=>setemail(e.target.value)}
      required
      />

      <input type="password"
      placeholder='Enter Password'
      value={password}
      onChange={(e)=>setpassword(e.target.value)}
      required
      />

        <button className="btn btn-primary" type='submit'>Login</button>
        <p>New guest? <a href="/register">Create an account</a></p>


      </form>
    </main>
  )
}

export default Login
