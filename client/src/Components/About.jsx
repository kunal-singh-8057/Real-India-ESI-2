import React from 'react'
import Navbar from './Navbar'
import '../Styles/About.css'
import { Link } from 'react-router-dom'
import img3 from '../Assets/img2.png'
import img4 from '../Assets/img9.png'
import ContactD from '../Components/ContactD'
import Footer from './Footer'

const About = () => {
  return (
    <>
    <Navbar/>
    <div className='s2'>
      <h1>
      Why Choose To <br></br>
      Invest Real Estate <br></br>
      Now
      </h1>
      <p  className='p2'>
      Real India.Es website is a dynamic online platform designed to simplify the process of buying, <br></br>
      selling, and renting properties. It serves as a comprehensive resource for both individuals <br></br>
      and real estate professionals, offering access to detailed property listings
      </p>
      <Link to='/dashboard' className='btn3'>Get Start</Link>
    </div>

    <div className='s4'>
      <img src={img4} className='img4'></img>
      <img src={img3} className='img3'></img>
    </div>

    <br></br>

    <div className='s5'>
      <h1>01</h1>
      <h2>development is getting faster</h2>
      <p>
      The "Fast Features" of a real estate project focus on accelerated development timelines, <br></br>
      utilizing efficient construction methods and streamlined regulatory processes. <br></br>
      This ensures quicker project completion and earlier availability for buyers  <br></br>
      or investors.
      </p>
    </div>

    <div className='s6'>
      <h1>02</h1>
      <h2>Can For The Long Term</h2>
      <p>
      Long-term benefits of a real estate firm can significantly impact its growth and <br></br>
      success, creating lasting value for both the business and its clients. One of the primary <br></br>
      advantages is sustained revenue generation.
      </p>
    </div>


    <div className='s7'>
      <h1>03</h1>
      <h2>Easy To Understand</h2>
      <p>
      Another benefit is an improved reputation. A real estate firm that consistently offers good service <br></br>
      and delivers successful projects will build trust with clients. This makes it easier to attract <br></br>
      new clients and keep old ones, ensuring the business continues to grow. 
      </p>
    </div>

    <br></br>
    <br></br>
    <br></br>
    <br></br>
    <ContactD/>
    <br></br>
    <Footer/>
    </>
  )
}

export default About