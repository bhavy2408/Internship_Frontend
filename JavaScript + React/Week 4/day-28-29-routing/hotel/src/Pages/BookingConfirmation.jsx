import React from 'react'
import {Link } from 'react-router-dom'

const BookingConfirmation = () =>{

    let booking = null

    try {
      const savingBooking = sessionStorage.getItem('bookingDetails')
      booking = savingBooking ? JSON.parse(savingBooking) : null
    } catch {
      booking = null
    }

    if(!booking){
        return(
            <div className="not-found">
                <h1>No Booking Found!</h1>
                <Link to="/booking">Go to Booking</Link>
            </div>
        )
    }

    return(
    <main className="confirmation-page">
      <h1>🎉 Booking Confirmed!</h1>

      <p>Your hotel booking has been submitted successfully.</p>

      <h2>Booking Details</h2>

      <p>Guest Name: {booking.name}</p>
      <p>Email: {booking.email}</p>
      <p>Room: {booking.roomtype}</p>
      <p>Check-in: {booking.checkin}</p>
      <p>Check-out: {booking.checkout}</p>
      <p>Guests: {booking.guests}</p>

      <Link to="/rooms">Explore More Rooms</Link>

    </main>
    )
}

export default BookingConfirmation