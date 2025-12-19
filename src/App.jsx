
import {Route, Routes} from 'react-router-dom'
import Home from './pages/home'
import Doctor from './pages/doctor'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppoinment from './pages/MyAppoinment'
import Apointment from './pages/Apointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/doctors' element={<Doctor></Doctor>}></Route>
        <Route path='/doctors/:speciality' element={<Doctor></Doctor>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/myProfile' element={<MyProfile></MyProfile>}></Route>
        <Route path='/myAppointments' element={<MyAppoinment></MyAppoinment>}></Route>
        <Route path='/appointment/:docId' element={<Apointment></Apointment>}></Route>
      </Routes>
      <Footer></Footer>
    </div>
  )
}

export default App