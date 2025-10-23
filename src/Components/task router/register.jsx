import React from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {

    const navigate = useNavigate()

    const handleSubmit = (e)=> {
        e.preventDefault();
        navigate('/login')
        console.log("Submitted")
    }

    
  return (
    <div>
      <h1>Registeration Page</h1>
        <form onSubmit={handleSubmit}>
        <label>Name : </label> 
        <input type='text' id = "name" placeholder='Enter Your Name' required/>

        <br></br>

        <label>Phone Number : </label>
        <input type="tel" id="phone" name="phone"  required></input>

        <label >Email Id :</label>
        <input type='text' id="email" required></input>
        <br></br>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default Register
