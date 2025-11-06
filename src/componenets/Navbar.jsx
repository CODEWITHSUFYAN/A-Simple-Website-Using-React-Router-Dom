import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav>
      <Link to="/" className='nav-Link'>Home</Link>
      <Link to="/about" className='nav-Link'>About</Link>
      <Link to="/contact" className='nav-Link'>Contact</Link>
    </nav>
  )
}

export default Navbar