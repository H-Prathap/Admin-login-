import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../assets/styles/home.css'
import NavBar from './NavBar'

const Home = () => {
  let [user, setUser] = useState([])
  let navigate = useNavigate()

  let fetchApi = async () => {
    try {
      let apiData = await axios.get(`http://localhost:4000/user`)
      setUser(apiData.data)
    } catch (error) {
      alert(`Issue with Api Data`)
    }
  }

  useEffect(() => {
    fetchApi()
  }, [])

  let User = (id) => {
    navigate(`/userlogin/${id}`)
  }

  return (
    <>
    {/* <NavBar/> */}
      <div className="home">
        <h1>Users Data</h1>

        {user && user.length > 0 ? (
          user.map((user, i) => (
            <p 
              key={i}
              onClick={() => User(user.id)}
              style={{
                cursor: "pointer",
                padding: "6px 0",
              }}
            >
              {user.name}
            </p>
          ))
        ) : (
          <p>No users found</p>
        )}
      </div>
    </>
  )
}

export default Home
