import {Routes,Route} from "react-router-dom"
import Register from "./pages/Register"
import LogIn from "./pages/LogIn"
import Profile from "./pages/Profile"

function App() {
  return (
    <>
     <Routes>
      <Route path="/" element={<Register/>}/>
      <Route path="/login" element={<LogIn/>}/>
      <Route path="/profile" element={<Profile/>}/>
     </Routes>
    </>
  )
}

export default App
