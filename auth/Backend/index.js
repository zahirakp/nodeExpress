let express = require("express")
let jwt = require("jsonwebtoken")
let cors = require("cors")
let bcrypt = require("bcrypt")
let cookieParser = require("cookie-parser")


let app = express()

app.use(cors({ origin: "http://localhost:5173", credentials: true }))
app.use(cookieParser())
app.use(express.json())
let secret_key = "mykey"

let users = []

let products=[
    {
        id:1,
        name:"i phone 14",
        price:59000
    },
    {
        
        id:2,
        name:"i phone 16",
        price:70000
    }
]

//register 

app.post("/register", async (req, res) => {

    let { email, Password, role } = req.body.user
    const bPass = await bcrypt.hash(Password, 10)
    let user = { email, Password: bPass, role }
    users.push(user)
    console.log("new user Registerd", user);
    res.send("user Registred Successfully")


})

//login 

app.post("/login", async (req, res) => {
    let { email, Password } = req.body.user

    let user = users.find((u) => u.email == email)
    if (!user) return res.send({ userFound: false, msg: "user not found" })

    let match = await bcrypt.compare(Password, user.Password)
    if (!match) return res.send({ passMatch: false, msg: "wrong password !" })

    const jwToken = jwt.sign({ email: user.email, role: user.role }, secret_key)

    res.cookie("token", jwToken, { httpOnly: true, sameSite: "lax" })
    res.send("login successfully")

})

//miidleware

function auth(req, res, next) {
    const token = req.cookies.token

    if (!token) return res.send("no token")

    jwt.verify(token, secret_key, (err, data) => {
        if (err) return res.send("no token invalid")
        console.log(data);
        req.user = data
        next()

    })
}

//adminAuth midd

function adminAuth(req,res,next){
    if(req.user.role !== "admin") return res.send({allowed:false,msg:"not allowed"})
        next()
}

//profile

app.get("/profile",auth,(req,res)=>{
    res.send({email:req.user.email,role:req.user.role})
})

//logout
app.post("/loggout", (req, res) => {
    res.clearCookie("token")
    res.send("Logged out")
})

//showproduct 

app.get("/products",(req,res)=>{
    res.send(products)
})

//add product

app.post("/products",auth,adminAuth,(req,res)=>{
    let {name,price}=req.body
    let newProduct={id:products.length+1,name,price}
    products.push(newProduct)
    res.send("new product added")
})

//edit products

app.patch("/products/:id",auth,adminAuth,(req,res)=>{
    let id=req.params.id
    let {name,price}=req.body
    let UpdatedProduct;
    for(let i=0;i<products.length;i++){
        if(products[i].id == id){
            if(name){
                products[i].name=name
            }
             if(price){
                products[i].price=price
            }
            UpdatedProduct=true
        }else{
             UpdatedProduct=false
        }
    }

    if(UpdatedProduct){
        res.send("product not found")
    }else{
        res.send("product updated")
    }
})

//delete

app.delete("/products/:id",auth,adminAuth, (req, res) => {
    let id = req.params.id

    let newProducts = products.filter(p => p.id != id)

    if (products.length === newProducts.length) {
        return res.send("product not found")
    }

    products = newProducts

    res.send("product deleted")
})

app.listen(3000, () => {

    console.log(" server running http://localhost:3000");

})