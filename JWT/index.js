const  express=require("express")
const  jwt=require("jsonwebtoken")
const app=express()

let user=[{id:1,email:"zayy@gmail.com"}]

let jwtkey="MyKey"

let jwtToken=jwt.sign(user,jwtkey,{expiresIn:"1h"})
 console.log(`jwtToken: ${jwtToken}`);
 


app.listen(3000,()=>{})