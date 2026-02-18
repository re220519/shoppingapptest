import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
function Navbar() {
  return (
    <div className='Navbar'>
        <h2 className='logo'>Logo</h2>
        <div className='nav-links'>
         <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/product">Product</NavLink>
        <NavLink to="/cart">Cart</NavLink> 
        </div>
    </div>
  )
}

export default Navbar