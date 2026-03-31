import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile() {
  let navTo = useNavigate()

  let [user, Setuser] = useState("")
  let [role, Setrole] = useState("")
  let [products, setproducts] = useState([])
  useEffect(() => {

    axios.get("http://localhost:3000/profile", { withCredentials: true })
      .then(res => {
        if (res.data == "no token") return navTo("/login")
        Setuser(res.data.email)
        Setrole(res.data.role)
      })
      .catch(err => console.log(err))
  }, [])

  async function handleLoggout() {

    let res = await axios.post("http://localhost:3000/loggout", {}, { withCredentials: true })
    alert(res.data)
    navTo = ("/login")

  }

  //showProduct

  async function showProduct() {

    let res = await axios.get("http://localhost:3000/products", { withCredentials: true })
    setproducts(res.data)
  }
  async function addProduct() {

    let name = prompt("entre product name")
    let price = prompt("entre product price")

    if (!name || !price) return

    try {

      let res = await axios.post("http://localhost:3000/products", { name, price }, { withCredentials: true })

      if (res.data == "no token") return navTo = ("/login")
      if (res.data.allowed == false) return alert(res.data.msg)

      alert(res.data)
      showProduct()

    } catch (error) {
      console.log(error);

    }

  }

  //edit product

  async function editProduct(){
   
     let id = prompt("entre product id")
     let name = prompt("entre product name")
    let price = prompt("entre product price")

    if (!name || !id || !price) return alert(res.data.msg)
     try {
      
      
      let res = await axios.patch(`http://localhost:3000/products/${id}`, { name, price }, { withCredentials: true })

      if (res.data == "no token") return navTo=("/login")
      if (res.data.allowed == false) return alert(res.data.msg)

        alert(res.data)
        showProduct()

     } catch (error) {
      console.log(error);
      
     } 

  }

  async function DltProduct() {
  let id = prompt("enter product id")

  if (!id) return

  let res = await axios.delete(
    `http://localhost:3000/products/${id}`,
    { withCredentials: true }
  )

  alert(res.data)
  showProduct()
}
  return (
    <>
      <h1>profile</h1>
      <h2>{user}</h2>
      <h3>role: {role}</h3>

      <button onClick={handleLoggout}>loggout</button><br /> <br /> 

      <div>
        <button onClick={showProduct}>show products </button><br /> <br />
        <button onClick={addProduct}> add products</button><br /> <br />
        <button onClick={editProduct}> edit product</button><br /> <br />
        <button onClick={DltProduct}>delete product</button><br /> 
      </div>

      <div>
        <ol>
          {
            products.map(p => <li key={p.id}> Name : {p.name} | Price : {p.price} </li>)
          }
        </ol>
      </div>


    </>
  )
}

export default Profile
