import React from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

    const loginnav = useNavigate()

    const handleLogin = (e)=> {
        e.preventDefault();
        loginnav('/home')
        console.log("Logined")
    }


  return (
    <div>
      <h2>Login Page</h2>

      <form onSubmit={handleLogin}>
        <label>Your Name : </label>
        <input type='text' id = 'login-name' placeholder='Enter Your Name..' required></input>
<br></br>
         <label>Your Email : </label>
        <input type='email' id = 'login-name' placeholder='Enter Your Email..' required></input>
<br></br>
        <label>Password : </label>
        <input type='password' id = 'login-pass' placeholder='Enter Your Pass..'required></input>

 <br></br>

        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
