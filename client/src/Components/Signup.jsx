import React from 'react'
import '../Styles/Signup.css'
import {Link, useNavigate} from 'react-router-dom'
import { useState } from 'react'
import Axios from 'axios'
const Signup = () => {

  const[username,setusername] = useState("");
  const[password,setpassword] = useState("");

  const navigate = useNavigate();


  const signup = ()=>{
    Axios.post("http://localhost:4500/api/v1/addusers",{
      username:username,
      password:password
    }).then(()=>{
      navigate("/home")
      alert("Data added successfully")
    })
  }

  return (
    <>
    <div className='b1'>
      <div className='f1'>
        <h1>Signup</h1>
        <div className='f2'>
        <input placeholder='Enter the username here' onChange={(e)=>{setusername(e.target.value)}}></input>
        <br></br>
        <input placeholder='Enter the password here' onChange={(e)=>{setpassword(e.target.value)}}></input>
        <br></br>
        <button onClick={signup}>Signup</button>
        </div>
        <div className='f3'>
          <h4>Already have an Account :</h4> <Link className='log' to='/login'>Login</Link>
        </div>
        <h4 className='f4'>Login as an Admine :</h4><Link className='alog' to='/admine'>Admine</Link>
      </div>
    </div>
    </>
  )
}

export default Signup