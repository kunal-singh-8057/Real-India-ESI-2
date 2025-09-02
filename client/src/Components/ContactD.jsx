import React, { useState } from 'react'
import '../Styles/ContactD.css'
import img5 from '../Assets/img10.png'
import Axios from 'axios'


const ContactD = () => {

  const[email,setemail] = useState("");

  const addcon = ()=>{
    Axios.post("http://localhost:4500/api/v1/addcontact",{
      email:email
    }).then(()=>{
      alert("Thanks for joining us Our team will contact you soon")
    })
  }
  return (
    <>

    <div className='c1'>
      <img src={img5} className='img5'></img>
      <h1>You Can Consult Here</h1>
      <p>Get in touch with us today for any inquiries. <br></br>
        We're here to assist you!</p>

        <input placeholder='Enter The Email Here' onChange={(e)=>{setemail(e.target.value)}}></input>
        <button className='btn5' onClick={addcon}>Submit</button>
    </div>

    </>
  )
}

export default ContactD