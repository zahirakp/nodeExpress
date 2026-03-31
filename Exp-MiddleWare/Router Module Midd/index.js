import express from 'express';
const app = express();

function isUser(req,res,next){

    if(req.query.user == "true"){
        next()
    }else{
        res.send("Not logged")
    }
}

app.get("/",(req,res)=>{
    res.send("hello ")
})
app.get("/users",(req,res)=>{
    res.send("hello user")
})



app.listen(3000, () => {
    console.log(`Server is running on http://localhost:3000`);
});
