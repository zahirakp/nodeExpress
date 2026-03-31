import React, { useEffect, useState } from 'react'
import axios from "axios"

function App() {

let [bookings,setbookings]=useState([])

useEffect(()=>{
  axios.get("http://localhost:3001")
  .then((res)=>
    setbookings(res.data)
  )
  .catch((err)=>{
    console.log("something went wrong",err.message);
    
  })
},[])

  return (
    <>
    <h1>Hotel Booking</h1>

    <ul>
      {
        bookings.map((booking,i)=>{
          return <li key={i}> {booking.hotel} {booking.price} </li>
        })
      }
    </ul>
      
    </>
  )
}

export default App
