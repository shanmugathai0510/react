import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../Pages/home'
import About from '../Pages/about'
import Signup from '../Pages/signup'
import Loginpage from '../Pages/loginpage'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Loginpage />} />
    </Routes>
  )
}

export default AppRoutes;