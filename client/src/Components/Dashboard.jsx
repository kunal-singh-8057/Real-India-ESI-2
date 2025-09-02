import React, { useEffect, useState } from 'react'
import '../Styles/Dashboard.css'
import Navbar from '../Components/Navbar'
import ContactD from './ContactD'
import Footer from './Footer'
import{Chart as ChartJS} from 'chart.js/auto';
import {Bar,Doughnut,Line} from 'react-chartjs-2'
import Axios from 'axios'



const Dashboard = () => {

  const[chart,setchart] = useState([]);

  useEffect(()=>{
    Axios.get("http://localhost:4500/api/v1/viewprojects")
    .then((response)=>{
      setchart(response.data)
    })
  },[])

  


  return (
<>
<Navbar/>
<br></br>
<br></br>
<div className='chartset'>

<div className='chart1'>
<Line
 data={{
  labels:["Road","Railway","Gas","Hailway"],
  datasets:[{
    label:"Dates",
    data:chart.map(y=>y.duration)
  }]
}}
/>
</div>


<div className='chart2'>
<br></br>
<br></br>
<br></br>
<br></br>
<Bar 
data={{
  labels:["Road","Railway","Gas","Hailway"],
  datasets:[{
    label:"Projects",
    data:chart.map(y=>y.duration)
  }]
}}
/>
</div>


<div className='chart3'>

<Doughnut
data={{
  labels:["Road","Railway","Gas","Hailway"],
  datasets:[{
    label:"Projects",
    data:chart.map(y=>y.duration),
    backgroundColor:[
      "#ff69b4",
      "#00bfff",
      "#90ee90",
      "orange"
    ]
  }]
}}
 className='vivo'/>
</div>

</div>

<ContactD/>
<br></br>
<Footer/>
</>
  )
}

export default Dashboard