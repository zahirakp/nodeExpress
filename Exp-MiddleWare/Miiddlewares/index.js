const express = require("express")
const app = express()


//application middleware =>

// app.use((req, res,next) => {
//     console.log("middleware is runnig");
//     next()
// })

// app.get("/", (req, res) => {
//     res.send("<h1>Home Page</h1>")   
// })
// app.get("/users", (req, res) => {
//     res.send("<h1>User Page</h1>")
// })

//Router middleware =>

// const MiddFunction=(req,res,next)=>{
//     if(req.query.admin == "true"){
//         next()
//     }else{
//         res.send("Somethin Went wrong")
//     }
// }

// app.get("/admin",MiddFunction,(req,res)=>{
//     res.send("Welcome Admin")
// })


//static =>

// app.use(express.static("public"))


//Third Party Middleware:-
//1.Cors()

//const cors=require("cors")
//app.use(express.json())
// app.use(cors({origin:"http://localhost:5173/"}))
// app.post("/user",(req,res)=>{
//     console.log(req.body);
//     res.send(req.body)

// })




//2.morgan() => this giveus to URL and Method in our terminal

// const morgan=require("morgan")
// app.use(morgan("dev"))
// app.get("/",(req,res)=>{                                 
//     res.send("helloo")
// })


//3.multter  => used for file upload like imag,pdf etc..

const multer = require("multer")
const cors = require("cors")
app.use(express.json())
app.use(cors())

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./upload")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
})


const upload = multer({ storage })
app.post("/fileupload", upload.single("image"),(req, res) => {
        res.send("file uploaded")
    }
)



app.listen(3000, () => {

    console.log("server running http://localhost:3000");

})