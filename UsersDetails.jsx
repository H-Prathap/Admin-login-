import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import NavBar from './NavBar'
import '../assets/styles/usersdetails.css'

const UsersDetails = () => {
  let { id } = useParams()
  let [user, setUser] = useState(null)

  let getUser = async () => {
    try {
      let res = await axios.get(`http://localhost:4000/user/${id}`)
      setUser(res.data)
    } catch (error) {
      alert("Error fetching details")
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <div className='details-page '>
      <div className="details-card">
      {/* <NavBar/> */}
      <h1>User Details</h1>

      {user ? (
        <>
          <p>Name: {user.name}</p>
          <p>Username: {user.username}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>{user.address.street}</p>
          <p>{user.address.city}</p>
          <p>{user.address.zipcode}</p>
          <p>{user.company.name}</p>
          <p>{user.company.catchPhrase}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
      </div>
    </div>
  )
}

export default UsersDetails
