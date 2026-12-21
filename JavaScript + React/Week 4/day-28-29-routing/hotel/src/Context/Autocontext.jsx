import {createContext , useContext , useState} from 'react'

const AutoContext = createContext()

export const AuthProvider = ({children})=>{
    const [isloggedin , setisloggedin ] = useState(
      () => sessionStorage.getItem('isLoggedIn') === 'true'
    );

    const login = () =>{
        setisloggedin(true)
        sessionStorage.setItem('isLoggedIn', 'true')
    }

    const logout = () =>{
        setisloggedin(false)
        sessionStorage.removeItem('isLoggedIn')
    }
    return(
        <AutoContext.Provider value={{isloggedin , login , logout}}>
            {children}
        </AutoContext.Provider>
    )
}

export const useAuth =() =>{
    return useContext(AutoContext)
}