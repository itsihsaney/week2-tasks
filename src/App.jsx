import React from "react";
import { BrowserRouter, Routes, Route , Link} from "react-router-dom";

// import Home from "./Components/router/home";
import Positive from "./Components/router/positive";
import Negative from "./Components/router/negative";

import Register from "./Components/task router/register";
import Login from "./Components/task router/login";
import Home from "./Components/task router/home";

import './App.css';


function App() {
  return (
    

    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>

      </Routes>
    </BrowserRouter>
    
  )
}

export default App;

