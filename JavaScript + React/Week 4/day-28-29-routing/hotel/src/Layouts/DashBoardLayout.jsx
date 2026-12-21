import React from 'react'
import {Link , Outlet , useNavigate} from 'react-router-dom'
import {useAuth} from '../Context/Autocontext'

const DashBoardLayout = () => {

    const {logout} = useAuth()
    const navigate = useNavigate()

    const  handlelogout = () => {
        logout()
        navigate('/login')
    }

  return (
    <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
            <h2>Grand luxe</h2>

            <nav>
                <Link to="/dashboard">DashBoard</Link>
                <Link to="/dashboard/bookings">My Bookings</Link>
                <Link to="/dashboard/profile">My Profile</Link>

                <button onClick={handlelogout}>
                    Logout
                </button>
            </nav>
        </aside>
        <main>
            <Outlet/>
        </main>
      
    </div>
  )
}

export default DashBoardLayout
