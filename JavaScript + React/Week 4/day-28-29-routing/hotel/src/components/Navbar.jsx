import React from 'react'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
        <h2>Grand Lux</h2>

        <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/rooms">Rooms</NavLink>
            <NavLink to="/mybooking">My Booking</NavLink>
            <NavLink to="/login">Login</NavLink>
        </div>
    </nav>
  )
}

export default Navbar
