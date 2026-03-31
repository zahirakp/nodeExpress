import axios from 'axios'
import React from 'react'
import { useState } from 'react'

function Login() {

      let [email,setEmail]=useState("")
      let [Password,setPassword]=useState("")

      async function handleSubmit(e) {
           e.preventDefault()
        let user={email,Password} 
        let res= await axios.post("http://localhost:3000/login",{user},{withCredentials:true})

        if(res.data.userFound == false) return alert(res.data.msg)
        if(res.data.passMatch == false) return alert(res.data.msg)

          alert(res.data)

      }

  return (
    <>
      <h1>Loging</h1>

       <form onSubmit={handleSubmit}>

        <input  type="email" placeholder='email' onChange={(e)=>{setEmail(e.target.value)}} required/> <br /> <br />
        <input  type="password" placeholder='password' onChange={(e)=>{setPassword(e.target.value)}} required/> <br /> <br />
    
        
        <button>submit</button>
     
    </form>
   <a href="/profile">profile</a>
    </>
  )
}

export default Login
