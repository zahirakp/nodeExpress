const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const cors = require("cors")
const app = express()

app.use(cors())
app.use(express.json())

let jwtKey = "MyKey"

let users = []


//register

app.post("/register", async (req, res) => {

    let { email, password } = req.body

    const Bpass = await bcrypt.hash(password, 10)
    let userData = { email, password: Bpass }
    users.push(userData)
    console.log("new user registered", userData);
    res.send("user registered successfully")



})

//login

app.post("/login", async (req, res) => {
    let { email, password } = req.body.user

    let user = users.find(u => u.email == email)
    if (!user) return res.send({ userFound: false, msg: "user not found" })

    let match = await bcrypt.compare(password, user.password)
    if (!match) return res.send({ passMatch: false, msg: "InCorrect Password" })

    const jwToken = jwt.sign({ email }, jwtKey)
    res.send({ jwToken })
})

//middleware 

function auth(req, res, next) {
    const token = req.headers.token
    if (!token) return res.send("no token ")


    jwt.verify(token, jwtKey, (err, data) => {
        if (err) return res.send("token invali")
        req.user = data
        next()
    })

}

//profile

app.get("/profile", auth, (req, res,) => {

    res.send(req.user.email)

})

app.listen(3001, () => {
    console.log("server running http://localhost:3001");

})
