import axios from 'axios'
import React from 'react'

function App() {
  function handleBtn(){
    axios.post(" http://localhost:3000/users",{name:"zahira"})
    .then(res=> console.log(res.data))
    .catch(res=> console.log(error))
   
  }

  return (
    <>
      <button onClick={handleBtn}>Get</button>
    </>
  )
}

export default App
