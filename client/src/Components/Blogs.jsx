import React, { useEffect, useState } from 'react'
import '../Styles/Blogs.css'
import Navbar from '../Components/Navbar'
import ContactD from './ContactD'
import Footer from './Footer'
import Axios from 'axios'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'


const Blogs = () => {

  const[users,setusers] = useState([]);
  const {id} = useParams();


  useEffect(()=>{
    Axios.get("http://localhost:4500/api/v1/viewblogs")
    .then((response)=>{
      setusers(response.data)
    })
  },[])

  useEffect(()=>{
    Axios.get("http://localhost:4500/api/v1/viewblogsbyid"+id)
    .then
  },[])

  return (
    <>
    <Navbar/>
    
    <div className='blogsets'>
      {
        users.map((user)=>{
          return(
            <div className='bset'>
              <img src={user.b_image} className='img16'></img>
              <br></br>
              <h3>{user.b_name}</h3>
              <br></br>
              <Link className='btn10' to={`/viewblogs/${user._id}`}>Read More</Link>
            </div>
          )
        })
      }
    </div>

    <ContactD/>
    <br></br>
    <Footer/>
    </>
  )
}

export default Blogs