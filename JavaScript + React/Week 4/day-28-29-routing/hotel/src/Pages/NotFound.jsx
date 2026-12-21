import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className="not-found">
      <span>404</span>
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <Link className="btn btn-primary" to="/">Return Home</Link>
    </main>
  )
}

export default NotFound
