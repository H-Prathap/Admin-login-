import React from 'react'
import { Link } from 'react-router-dom'
import '../assets/styles/navbar.css'

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="https://cdn.pixabay.com/photo/2018/04/18/18/56/user-3331256_1280.png" alt="" />
        <Link to="/home">Users-Interface</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/">Logout</Link></li>
      </ul>
    </nav>
  )
}

export default NavBar
