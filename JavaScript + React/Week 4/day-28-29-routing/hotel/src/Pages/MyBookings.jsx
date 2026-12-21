
import React from 'react'
import { Link } from 'react-router-dom'
import { useBookings } from '../Context/BookingContext'

const MyBookings = () => {
  const { bookings } = useBookings()

  return (
    <div className="bookings-page">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>No Booking Found</p>
          <Link to="/booking">Book Your Stay</Link>
        </div>
      ) : (
        bookings.map((booking, index) => (
          <div className="booking-card" key={booking.id}>
            <h2>Booking #{index + 1}</h2>
            <p>Guest Name: {booking.name}</p>
            <p>Email: {booking.email}</p>
            <p>Room: {booking.roomtype}</p>
            <p>Check-in: {booking.checkin}</p>
            <p>Check-out: {booking.checkout}</p>
            <p>Guests: {booking.guests}</p>
            <hr />
          </div>
        ))
      )}

      <Link to="/rooms">Explore Rooms</Link>
    </div>
  )
}

export default MyBookings
