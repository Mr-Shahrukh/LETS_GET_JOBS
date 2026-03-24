import React from 'react'
import "../css/Navbar.css";
const Navbar = () => {
  return (
    <>
    <nav className='Navbar'>
        <div className='logo'>
            <img src="Logo.png" alt="" />
        </div>
        <div className='Search-Bar'>
            <input type="text" placeholder='Search Jobs' />
            <button type='submit'>Search</button>
        </div>
        <div className='nav'>
    
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/">My_Cart</a></li>
                <li><a href="/">Login</a></li>
                <li><a href="/">About</a></li>
            </ul>
        </div>
    </nav>
    </>
  )
}

export default Navbar