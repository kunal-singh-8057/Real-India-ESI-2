import React from 'react'
import {Link} from 'react-router-dom'
import '../Styles/Navbar.css'


const Navbar = () => {
  return (
    <>
    <div className='nav'>
    
        <h1>Real India.Es</h1>
        <div className='d1'>
        <Link to='/home' className='navl'>Home</Link>
        <Link to='/project' className='navl'>Projects</Link>
        <Link to='/blogs' className='navl'>Blogs</Link>
        <Link to='/dashboard' className='navl'>Dashboard</Link>
        <Link to='/about' className='navl'>About</Link>
        <Link to='/' className='navll'>Logout</Link>
        </div>
    </div>
    </>
  )
}

export default Navbar