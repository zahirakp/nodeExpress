import React from 'react'
import { useState } from 'react'
import axios from "axios"

function App() {

  //req.body  with react


  const [name, setname] = useState("")
  const [age, setage] = useState("")
  const [status, setstatus] = useState("")

  async function HandleSubmit(e) {
 e.preventDefault()

    try {
      const res = await axios.post("http://localhost:3000/register", {
        name,
        age
      })
   

      setstatus(res.data)
    } catch  {
      console.log("something went wrong");

    }
  }
  return (
    <>

      <form onSubmit={HandleSubmit}>

        <input type="text" placeholder='entre name' value={name} onChange={(e) => setname(e.target.value)} /><br /> <br />
        <input type="text" placeholder='entre age' value={age} onChange={(e) => setage(e.target.value)} /><br /> <br />
        <button type='submit'>send</button>
        <h1>{status}</h1>

      </form>

    </>
  )
}

export default App
