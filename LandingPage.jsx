import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../assets/styles/landingpage.css'

const LandingPage = () => {
  let [form, setForm] = useState({ mail: "", pswd: "" })
  let navigate = useNavigate()

  let handelInput = (e) => {
    let keyName = e.target.name
    let keyValue = e.target.value
    setForm({ ...form, [keyName]: keyValue })
  }

  let handleSubmit = (e) => {
    e.preventDefault()

    let { mail, pswd } = form
    let credentials = {
      email: "prathap@gmail.com",
      password: "user123"
    }

    if (mail === credentials.email && pswd === credentials.password) {
      navigate("/home")
      
    } else {
      e.target[0].style.border = "2px solid red"
      e.target[1].style.border = "2px solid red"
      alert(`check your creditentials `)
    }
  }

  return (
    <div className="landingpage">
      <div className="login-card">
        <h1>Landing Page</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your Email"
            name="mail"
            value={form.mail}
            onChange={handelInput}
          />
          <input
            type="password"
            placeholder="Enter your Password"
            name="pswd"
            value={form.pswd}
            onChange={handelInput}
          />

          <button type="submit">Login</button>
        </form>
      </div>

    </div>
  )
}

export default LandingPage
