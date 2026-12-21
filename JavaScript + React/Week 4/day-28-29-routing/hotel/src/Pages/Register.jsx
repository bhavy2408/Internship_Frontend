import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {
  const [registered, setRegistered] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    setRegistered(true)
    setTimeout(() => navigate('/login'), 700)
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <span className="eyebrow">JOIN GRAND LUXE</span>
        <h1>Create Account</h1>
        {registered && <p className="success-message">Account created successfully.</p>}
        <input name="name" placeholder="Full name" required />
        <input name="email" type="email" placeholder="Email address" required />
        <input name="password" type="password" placeholder="Password" minLength="6" required />
        <button className="btn btn-primary" type="submit">Create Account</button>
        <p>Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </main>
  )
}

export default Register
