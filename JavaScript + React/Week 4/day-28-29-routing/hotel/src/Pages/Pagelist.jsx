import React from 'react'
import {Routes , Route} from 'react-router-dom'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Home from './Home'
import Rooms from './Rooms'
import RoomDetails from './RoomDetails'
import Booking from './Booking'
import MyBookings from './MyBookings'
import About from './About'
import Contact from './Contact'
import Login from './Login'
import Register from './Register'
import NotFound from './NotFound'
import Profile from './Profile'
import Dashboard from './Dashboard'
import DashboardLayout from '../Layouts/DashBoardLayout'
import ProtectedRoute from './ProtectedRoute'
import BookingConfirmation from './BookingConfirmation'


const Pagelist = () => {
  return (
    <>

    <Navbar/>
        <Routes>
          
          <Route path="/" element={<Home/>}/>
          <Route path="/rooms" element={<Rooms/>}/>
          <Route path="/rooms/:id" element={<RoomDetails/>}/>
          <Route path="/booking" element={<Booking/>}/>
          <Route path="/mybooking" element={<MyBookings/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/protectedroute" element={<ProtectedRoute/>}/>
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="bookings" element={<MyBookings />} />
              <Route path="profile" element={<Profile />} />
            </Route>
          </Route>
          <Route path="/BookingConfirmation" element={<BookingConfirmation />}></Route>
          <Route path="*" element={<NotFound />} />
        </Routes>


        <Footer/>
    </>
  )
}

export default Pagelist
