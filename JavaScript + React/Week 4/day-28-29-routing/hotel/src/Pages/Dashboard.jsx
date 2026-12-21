import React from 'react'
import { useBookings } from '../Context/BookingContext'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { bookings } = useBookings()

  return (
    <div className="dashboard-page">
      <h1>Welcome to Grand Luxe Hotel!</h1>
      <p>Welcome to your customer dashboard.</p>

      <div className="stats-grid">
        <article><span>Total Bookings</span><strong>{bookings.length}</strong></article>
        <article><span>Upcoming Stays</span><strong>{bookings.length}</strong></article>
        <article><span>Guest Status</span><strong>Active</strong></article>
      </div>
      <Link className="btn btn-primary" to="/dashboard/bookings">View My Bookings</Link>
    </div>
  )
}

export default Dashboard
