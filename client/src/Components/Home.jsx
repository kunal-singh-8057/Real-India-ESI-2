import React from 'react'
import '../Styles/Home.css'
import Navbar from '../Components/Navbar'
import img1 from '../Assets/img3.png'
import img2 from '../Assets/img1.png'
import { Link } from 'react-router-dom'
import '../Styles/Home.css'
import ContactD from './ContactD'
import Footer from './Footer'

const Home = () => {
  return (
    <>
    <Navbar/>
    <img src={img1} className='img1'></img>
    <img src={img2} className='img2'></img>
    <h1 className='h1'>Real India.Es</h1>
    <div className='heading1'>
      <h1>Smart Way To <br></br>
        Build The Infra</h1>
        <br></br>
        <p className='p1'>
        Welcome to your next home  where dreams meet reality and every space feels like yours.
        <br></br>
        Your perfect property journey begins here  let’s find a place that feels just right for you.
        </p>
       <Link to='/dashboard' className='btn1'>Get Started</Link> 
       <Link to='/about' className='btn2'>About Us</Link> 
    </div>

    <div className='data1'>
    
    <div className='s1'>
   <h2>38980</h2>
   <h3>Building Done</h3>
   </div>

   <div className='s1'>
   <h2>1980</h2>
   <h3>Project  Done</h3>
   </div>

   <div className='s1'>
   <h2>600+</h2>
   <h3>Member Join</h3>
   </div>
    </div>

    <ContactD/>
    <br></br>
    <br></br>
    <br></br>
    <br></br>
    <Footer/>
    </>
  )
}

export default Home