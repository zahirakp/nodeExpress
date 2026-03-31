const express=require("express")
const app=express()
const userRouter=require("./middlewares/userRouter")
const cors=require("cors")

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors())


app.get("/",userRouter)
app.get("/user",userRouter)
app.get("/user/:Id",userRouter)
app.get("/form",userRouter)
app.post("/register",userRouter)




app.listen(3000,()=>{
    console.log("server running http://localhost:3000/");
    
})