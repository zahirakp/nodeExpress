const express = require("express")
const app = express()

//1.Global Middleware => runs every request

// function logger(req,res,next){
//   console.log(req.method,req.url);
//  next()

// }
// app.use(logger)

// app.get("/",(req,res)=>{
//     res.send("helloo")
// })

//2. Route level middleware => only for specific route      //local..../?user=true and  local..../user/?user=true

// function isUser(req, res, next) {
//     if (req.query.user === "true") {
//         next()
//     } else {
//         res.send("user not logged")
//     }
// }

// app.get("/",isUser,(req,res)=>{
//     res.send("hello")
// })
// app.get("/user",isUser,(req,res)=>{
//     res.send("hello user")
// })

//modify request objec =>

    // function addUser(req,res,next){
    //     req.user={name:"zaayy",age:19}
    //     next()

    // }
    //  app.get("/",addUser,(req,res)=>{
    //   res.json(req.user) 
    // })








app.listen(3001, () => {
    console.log("server running http://localhost:3001");

})