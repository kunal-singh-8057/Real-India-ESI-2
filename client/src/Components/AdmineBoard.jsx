import React, { useState } from 'react'
import '../Styles/AdmineBoard.css'
import Axios from 'axios'

const AdmineBoard = () => {

  const[name,setname] = useState("");
  const[image,setimage] = useState("");
  const[department,setdepartment] = useState("");
  const[city,setcity] = useState("");
  const[area,setarea] = useState("");
  const[s_date,sets_date] = useState("");
  const[e_date,sete_date] = useState("");
  const[duration,setduration] = useState("");


  const submit = ()=>{
    Axios.post("http://localhost:4500/api/v1/addprojects",{
      name:name,
      image:image,
      department:department,
      city:city,
      area:area,
      s_date:s_date,
      e_date:e_date,
      duration:duration
    }).then(()=>{
      alert("Project Added Successfully")
    }).catch((error)=>{
      console.log(error)
    })
  }


  const link = ()=>{
  
  }


  return (
    <>
    <div className='a1'>
    <h1>Admine Panel</h1>
    <br></br>
    <div className='af1'>
      <input placeholder='Enter the project name here' onChange={(e)=>{setname(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project image here' onChange={(e)=>{setimage(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project department here' onChange={(e)=>{setdepartment(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project city here' onChange={(e)=>{setcity(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project area here' onChange={(e)=>{setarea(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project s_date here' onChange={(e)=>{sets_date(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project e_date here' onChange={(e)=>{sete_date(e.target.value)}}></input>
      <br></br>
      <input placeholder='Enter the project duration here' onChange={(e)=>{setduration(e.target.value)}}></input>
      <br></br>
      <br></br>
      <button onClick={submit}>Submits</button>
    </div>

    <div className='pbi'>
      <img src='https://tse1.mm.bing.net/th?id=OIP.RpCi_dsVIWJqh09l7oQ23gHaEK&rs=1&pid=ImgDetMain'></img>
      <h1>Accident Dashboard</h1>
      <a href='https://app.powerbi.com/links/gzZHTTJ8Ma?ctid=5cd313e1-5680-4ba2-b893-ded60da5f12d&pbi_source=linkShare'>View Dashboard</a>
    </div>


    </div>
    </>
  )
}

export default AdmineBoard