import React from 'react'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Users from './Users'
import Enquiry from './Enquiry'

function Routing() {
  return (
  <Routes>
    <Route path="/Home" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/users" element={<Users />} />
    <Route path="/enquiry" element={<Enquiry />} />
  </Routes>
  )
}

export default Routing
