const express=require("express")
const router=express.Router()

router.get("/",(req,res)=>{
    res.send("helloo express")
})
router.get("/user",(req,res)=>{
    res.send("heloo user")
})

//req params
router.get("/user/:Id",(req,res)=>{
    console.log(req.params.Id);
    res.send(req.params.Id)
    
})

//req query

router.get("/form",(req,res)=>{
console.log(req.query);
res.send("form submitted")

})

//req.body

router.post("/register",(req,res)=>{
    console.log(req.body);
    res.send("Data Recieved")
    
})
   


module.exports=router;