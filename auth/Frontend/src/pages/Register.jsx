import React, { useRef, useState } from 'react'
import axios from "axios"

function Register() {

    let [email,setEmail]=useState("")
    let [Password,setPassword]=useState("")
    let rolRef=useRef(null)
 async function handleSubmit(e){
    e.preventDefault()
    let user={email,Password,role:rolRef.current.value}
    let res=await axios.post("http://localhost:3000/register",{user}) 
    alert(res.data)
 }

  return (
    <>
    <h1>Register</h1>
    <form onSubmit={handleSubmit}>

        <input  type="email" placeholder='email' onChange={(e)=>{setEmail(e.target.value)}} required/> <br /> <br />
        <input  type="password" placeholder='password' onChange={(e)=>{setPassword(e.target.value)}} required/> <br /> <br />
    
        <select name="role" id="role" ref={rolRef}>
          <option value="user">user</option>
          <option value="admin">admin</option> <br /> <br />

        </select> <br /> <br />
        <button>submit</button>
    </form>

<a href="/login">login</a>

      
    </>
  )
}

export default Register
