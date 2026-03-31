const express=require("express")
const app=express()
app.use(express.json())

const userRouter=require("./Routes/userRouter")
app.use("/user",userRouter)



app.listen(3000,()=>{
    console.log("server running http://localhost:3000");
    
})
