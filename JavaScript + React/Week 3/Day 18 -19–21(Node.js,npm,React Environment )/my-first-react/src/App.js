import './App.css'
import Profile from './Component/Profile'
import Product from './Component/Product'
import Header from './Component/Header'
import Contact from './Component/Contact'
import Service from './Component/Service'
import Home from './Component/Home'
import Footer from './Component/Footer'

function App() {
  return(
    <div>
      <Header/>
      <Home/>
      <Contact/>
      <Service/>
      <Footer/>
      {/* <Profile/>
      <Product/> */}
    </div>
  )
  
}

export default App;
