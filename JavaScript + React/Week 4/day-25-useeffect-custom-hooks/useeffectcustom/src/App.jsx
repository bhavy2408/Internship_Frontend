
import React, { useState, useEffect } from 'react'

const App = () => {

  const [count, setcount] = useState(0)
  const [time , settime] = useState(new Date())
  const [user , setuser] = useState([])
  const [error , seterror] = useState('')
  const [loading , setloading] = useState(true)
  const [search , setsearch] = useState('')
const [city , setcity] = useState('')
  useEffect(()=>{
      const searchname = user.filter((search)=>{
        const searchmatch = user.name.toLowerCase().includes(search.toLowerCase())

        const citymatch = city == 'All' || user.address.city === city

        return searchmatch && citymatch
      })    
      const city = [
        'All',
        ...new set(user.map((user)=> user.address.city))
      ]

      const clearsearch = () =>{
        setsearch('')
        setcity('All')
      }
  })




  useEffect(()=>{
    const fetchuser = async ()=>{
      try{
        const responese = await fetch('https://jsonplaceholder.typicode.com/users?utm_source=chatgpt.com')
  
        if(!responese.ok){
          throw new Error('something went wrong !')
        }
  
        const data = await responese.json()
  
        setuser(data)
  
      }catch (err){
          seterror(err.message)
      }finally{
        setloading(false)
      }
    }
    fetchuser()
  },[])

  useEffect(() => {
    const timer = setInterval(() => {
      settime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])  

  useEffect(() => {
    document.title = `Count : ${count}`
  }, [count])


  return (
    <>
    <div>
      <h1>Counter App</h1>

      <h2>{count}</h2>

      <button onClick={() => setcount(prev => prev + 1)}>
        Increase
      </button>

      <button onClick={() => setcount(prev => prev - 1)}>
        Decrease
      </button>

      <button onClick={() => setcount(0)}>
        Reset
      </button>


      <h1>Digital Watch</h1>

      <h3>{time.toLocaleTimeString()}</h3>
       <p>Clock updates every second!</p>
    </div>


    <div className="container">

      <h1>User Management App</h1>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      {!loading && !error && (

        <div className="user-list">

          {user.map((user) => (

            <div className="user-card" key={user.id}>

              <h2>{user.name}</h2>

              <p><strong>Email:</strong> {user.email}</p>

              <p><strong>Phone:</strong> {user.phone}</p>

              <p><strong>City:</strong> {user.address.city}</p>

              <p><strong>Company:</strong> {user.company.name}</p>

            </div>

          ))}

        </div>

      )}

    </div>
    </>
  )
}

export default App
