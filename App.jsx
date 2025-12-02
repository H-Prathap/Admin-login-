import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import Home from './Components/Home'
import UserLogin from './Components/UserLogin'
import UsersDetails from './Components/UsersDetails'
import NavBar from './Components/NavBar'

const App = () =>{
  return(
    <>
    <div className="app">
      <Routes>
        <Route element={<LandingPage />} path="/" />
        <Route element={
          <>
            <NavBar />
            <Home />
          </>
        } path="/home" />
        <Route element={
          <>
            <NavBar />
            <UserLogin />
          </>
        } path="/userlogin/:id" />
        <Route element={
          <>
            <NavBar />
            <UsersDetails />
          </>
        } path="/usersdetails/:id" />
      </Routes>
    </div>
    </>
  )
}
export default App
