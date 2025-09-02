import React, { useEffect, useState } from 'react'
import '../Styles/Project.css'
import Navbar from './Navbar'
import ContactD from '../Components/ContactD'
import Footer from '../Components/Footer'
import Axios from 'axios'
import { Link } from 'react-router-dom'



const Project = () => {

  const[users,setusers] = useState([]);

useEffect(()=>{
  Axios.get("http://localhost:4500/api/v1/viewprojects")
  .then((response)=>{
    setusers(response.data)
  })
},[])


  return (
    <>
    <Navbar/>
    <br></br>
<div className='msets'>
{
      users.map((user)=>{
        return(
  
            
            <div className='cards'>
            <img src={user.image} className='imgs'></img>
            <br></br>
            <h1>{user.name}</h1>
            <br></br>
            <br></br>
            <Link className='btn9' to='/dashboard'>View stastistics</Link>
          </div>
        
        )
      })
    }
</div>
    <br></br>
    <ContactD/>
    <br></br>
    <Footer/>
    </>
  )
}

export default Project