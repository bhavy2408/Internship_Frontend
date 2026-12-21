import { useState } from 'react'
import {useLocation, useNavigate} from 'react-router-dom'
import {useBookings} from '../Context/BookingContext'

const getToday = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const Booking = () => {

  const { addBooking } = useBookings()
  const location = useLocation()
  const selectedRoom = location.state?.roomName || ''
  const [form, setform] = useState({
    name: '',
    email: '',
    checkin: '',
    checkout: '',
    roomtype: selectedRoom,
    guests: ''
  })

  const navigate = useNavigate()
  const today = getToday()

  const [errors, seterror] = useState({})

  const handleChange = e => {
    const { name, value } = e.target

    setform((prevForm) => {
      const nextForm = { ...prevForm, [name]: value }

      if (name === 'checkin' && nextForm.checkout && nextForm.checkout <= value) {
        nextForm.checkout = ''
      }

      return nextForm
    })

    seterror((prevErrors) => {
      const nextErrors = { ...prevErrors }
      const errorName = {
        checkin: 'checkIn',
        checkout: 'checkOut',
        roomtype: 'roomType'
      }[name]

      if (errorName) {
        delete nextErrors[errorName]
      } else {
        delete nextErrors[name]
      }
      return nextErrors
    })
  }

  const validation = () => {
    const newErrors = {}

    if (!form.name.trim()) {
      newErrors.name = 'Name is required'
    }
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!form.checkin) {
      newErrors.checkIn = 'Check-in date is required'
    } else if (form.checkin < today) {
      newErrors.checkIn = 'Check-in cannot be in the past'
    }

    if (!form.checkout) {
      newErrors.checkOut = 'Check-out date is required'
    } else if (form.checkin && form.checkout <= form.checkin) {
      newErrors.checkOut = 'Check-out must be after check-in'
    }

    if (!form.roomtype) {
      newErrors.roomType = 'Please select a room'
    }

    if (!form.guests) {
      newErrors.guests = 'Please select guests'
    }

    seterror(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()

    const isvalid = validation()

    if (isvalid) {
      let existingBookings = []

      try {
        const savedBooking = sessionStorage.getItem('allBookings')
        existingBookings = savedBooking ? JSON.parse(savedBooking) : []

        if (!Array.isArray(existingBookings)) {
          existingBookings = []
        }
      } catch {
        existingBookings = []
      }

      const newBooking = {
        ...form,
        id: Date.now()
      }

      existingBookings.push(newBooking)
      addBooking(newBooking)

      try {
        sessionStorage.setItem(
          'allBookings',
          JSON.stringify(existingBookings)
        )
        sessionStorage.setItem(
          'bookingDetails',
          JSON.stringify(newBooking)
        )
      } catch {
        alert('Your booking could not be saved because browser storage is unavailable.')
        return
      }

      alert('Your booking form has been submitted successfully.')
      navigate('/BookingConfirmation')
    }
  }

  return (
    <main className="booking-page">
      <div className="booking-card-wrap">
      <h1>Grand Luxe Hotel</h1>
      <h2>Reserve Your Stay</h2>

      <form className="form-card" action='' onSubmit={handleSubmit}>
        <label className="booking-field">Full name
        <input
          type='text'
          value={form.name}
          name='name'
          placeholder='Enter Full Name'
          onChange={handleChange}
          required
        />
        </label>

        <p>{errors.name}</p>

        <label className="booking-field">Email address
        <input
          type='email'
          value={form.email}
          name='email'
          placeholder='Enter Email'
          onChange={handleChange}
          required
        />
        </label>

        <p>{errors.email}</p>

        <label className="booking-field">Check-in
        <input
          type='date'
          value={form.checkin}
          name='checkin'
          min={today}
          onChange={handleChange}
          required
        />
        </label>

        <p>{errors.checkIn}</p>

        <label className="booking-field">Check-out
        <input
          type='date'
          value={form.checkout}
          name='checkout'
          min={form.checkin || today }
          onChange={handleChange}
          required
        />
        </label>

        <p>{errors.checkOut}</p>

        <label className="booking-field">Room type
        <select
          name='roomtype'
          id=''
          value={form.roomtype}
          onChange={handleChange}
          required
        >
          <option value=''> Select Option</option>-
          <option value='Deluxe Room'>Deluxe Room</option>
          <option value='Premium Suite'>Premium Suite</option>
          <option value='Royal Suite'>Royal Suite</option>
          <option value='Family Suite'>Family Suite</option>
        </select>
        </label>

        <p>{errors.roomType}</p>

        <label className="booking-field">Guests
        <select
          name='guests'
          id=''
          value={form.guests}
          onChange={handleChange}
          required
        >
          <option value=''>Select Option</option>
          <option value='1'>Guests 1</option>
          <option value='2'>Guests 2</option>
          <option value='3'>Guests 3</option>
          <option value='4'>Guests 4</option>
          <option value='5'>Guests 5</option>
        </select>
        </label>

        <p>{errors.guests}</p>

        <button type='submit'>Book Now</button>
      </form>
      </div>
    </main>
  )
}

export default Booking
