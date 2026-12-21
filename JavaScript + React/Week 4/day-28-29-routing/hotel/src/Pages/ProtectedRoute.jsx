import React from 'react'
import {Navigate , Outlet} from 'react-router-dom'
import {useAuth} from '../Context/Autocontext'

const ProtectedRoute = () =>{
    const {isloggedin} = useAuth()

    if(!isloggedin){
        return<Navigate to="/login" replace/>
    }
    return <Outlet/>
}

export default ProtectedRoute