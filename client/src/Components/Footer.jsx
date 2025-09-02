import React from 'react'
import '../Styles/Footer.css'
import img12 from '../Assets/img12.png'
import {Link} from 'react-router-dom'
import img8 from '../Assets/img8.png'
 
const Footer = () => {
  return (
    <>
    <div className='fo1'>

      <ul>
        <h1>Real India.Es</h1>
        <br></br>
        <p>Get in touch with us today for any <br></br>
           inquiries. We're here to assist <br></br>
           you!</p>
           <img src={img12}></img>
      </ul>

      <ul className='ul2'>
        <Link to='/home' className='navl1'>Home</Link>
        <Link to='/dashboard' className='navl1'>Dashboard</Link>
        <Link to='/blog' className='navl1'>Blogs</Link>
        <Link to='/projects' className='navl1'>Projects</Link>
        <Link to='/about' className='navl1'>About</Link>
      </ul>

     <ul className='ul3'>
       <Link to='/home' className='navl2'>FQA</Link>
        <Link to='/dashboard' className='navl2'>Home</Link>
        <Link to='/blog' className='navl2'>Blogs</Link>
        <Link to='/projects' className='navl2'>Projects</Link>
        <Link to='/about' className='navl2'>About</Link>
     </ul>
    </div>

    <img src={img8} className='img13'></img>
    
    </>
  )
}

export default Footer