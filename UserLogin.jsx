import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import NavBar from './NavBar'
import '../assets/styles/userlogin.css'

const UserLogin = () => {
  let { id } = useParams()
  let navigate = useNavigate()
  let [user, setUser] = useState(null)
  let [pswd, setPswd] = useState("")
  let Password = "user123"
  let fetchUser = async () => {
    try {
      let res = await axios.get(`http://localhost:4000/user/${id}`)
      setUser(res.data)
    } catch (error) {
      console.log("Error fetching user")
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])

  let handleSubmit = (e) => {
    e.preventDefault()

    if (pswd === Password) {
      navigate(`/usersdetails/${id}`)
    } else {
      alert("Wrong Password")
    }
  }

  return (
    <div className="userlogin-page">
      {/* <NavBar /> */}
      <h1>User Login</h1>

      {user ? (
        <form onSubmit={handleSubmit}>
          <label>Email</label><br />
          <input
            type="email"
            value={user.email}
          /><br /><br />
          <label>Password</label><br />
          <input
            type="password"
            placeholder="Enter Password"
            value={pswd}
            onChange={(e) => setPswd(e.target.value)}
          /><br /><br />
          <button>Login</button>
        </form>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  )
}

export default UserLogin
