const express=require("express")
const app=express()


//multiple middileware => executing in order 

function m1(req,res,next){
   console.log("Midd 1 executed")
   next()
   
}
function m2(req,res,next){
   console.log("Midd 2 executed")
   next()
   
}

app.get("/",m1,m2,(req,res)=>{

    res.send("helloo")
})

app.listen(3000,()=>{
    console.log("server running http://localhost:3000");
    
})