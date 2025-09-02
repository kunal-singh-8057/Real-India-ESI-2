import React, { useEffect, useState } from 'react'
import Axios from 'axios'
import { useParams } from 'react-router-dom';

const ViewBlogs = () => {

    const[users,setusers] = useState([]);
    const {id} = useParams();

   useEffect(()=>{
    Axios.get("http://localhost:4500/api/v1/viewblogsbyid/"+id)
    .then((response)=>{
        setusers(response.data)
    }).catch((err)=>{
        console.log(err)
    })
   },[])

  return (
    <>
    <p>{users.b_content}</p>
    </>
  )
}

export default ViewBlogs