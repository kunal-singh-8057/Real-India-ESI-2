import React from 'react'
import '../Styles/Admine.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Axios from 'axios'

const Admine = () => {

  const[username,setusername] = useState("");
  const[password,setpassword] = useState("");

  const navigate = useNavigate();

  
  const signup = ()=>{
    Axios.post("http://localhost:4500/api/v1/addadmine",{
      username:username,
      password:password
    }).then((result)=>{
      if(result.data = "success")
      {
        navigate("/admineboard")
        alert("welcome Admine")
      }
    })
  }

  return (
    <>
      <div className='b1'>
      <div className='f1'>
        <h1>Admine Signup</h1>
        <br></br>
        <div className='f2'>
        <input placeholder='Enter the username here' onChange={(e)=>{setusername(e.target.value)}}></input>
        <br></br>
        <input placeholder='Enter the password here' onChange={(e)=>{setpassword(e.target.value)}}></input>
        <br></br>
        <button onClick={signup}>Login</button>
        </div>
        <div className='f3'>
          <h4>Login as a new user :</h4> <Link className='log' to='/login'>Login</Link>
        </div>
        <h4 className='f4'>Signup as a new user :</h4><Link className='alog' to='/'>Signup</Link>
      </div>
    </div>
    </>
  )
}

export default Admine