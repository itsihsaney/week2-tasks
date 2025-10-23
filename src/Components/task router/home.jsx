import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {

    const homenav = useNavigate()
    homenav('/home')
  return (
<div>
    <h1>
        Home page 
    </h1>
</div>
  )
}

export default Home
