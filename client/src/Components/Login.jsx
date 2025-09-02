import React from 'react'
import '../Styles/Signup.css'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Axios from 'axios'
const Login = () => {

  const[username,setusername] = useState("");
  const[password,setpassword] = useState("");

  const navigate = useNavigate();


  const login = ()=>{
    Axios.post("http://localhost:4500/api/v1/login",{username,password})
    .then((response)=>{
     if( response.data === "success")
     {
      alert("Welcome bcak user")
      navigate("/home")
     }
    })
  }


  return (
    <>
        <div className='b1'>
      <div className='f1'>
        <h1>Login</h1>
        <div className='f2'>
        <input placeholder='Enter the username here' onChange={(e)=>{setusername(e.target.value)}}></input>
        <br></br>
        <input placeholder='Enter the password here' onChange={(e)=>{setpassword(e.target.value)}}></input>
        <br></br>
        <button onClick={login}>Login</button>
        </div>
        <div className='f3'>
          <h4>Don't have an account :</h4> <Link className='log' to='/'>Signup</Link>
        </div>
        <h4 className='f4'>Login as an Admine :</h4><Link className='alog' to='/admine'>Admine</Link>
      </div>
    </div>
    </>
  )
}

export default Login