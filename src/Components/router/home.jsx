import React from 'react'
import {useNavigate} from 'react-router-dom'
import { useState } from 'react'


export default  function Home() {

  const [value , setValue] = useState("")
  const navigate = useNavigate()
  const handleChange = (event)=> {
    setValue(event.target.value)
  }
  return (
    <div>
      <h1>Home Page</h1>
      <input type='text' placeholder='Enter' value={value} onChange={handleChange}></input>
      <button onClick={()=> navigate('/positive')}>Positive</button>
      <button onClick={()=> navigate('/negative')}>Negative</button>
      <button>Submit</button>
    </div>
  )
}

