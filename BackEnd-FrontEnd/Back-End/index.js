const fs = require("fs")
const http = require("http")
const path = require("path")
require("dotenv").config();

let PORT=process.env.PORT
let FE_URL=process.env.FE_URL

const server = http.createServer((req, res) => {
    if (req.url === "/") {

        fs.readFile(
            path.join(__dirname, "data.json"),
            "utf8",
            (err, data) => {
                if (err) {
                    console.log("something went wrong", err);
                }

                res.writeHead(200, {
                    "content-type": "application/json",
                    "access-control-allow-origin": FE_URL
                })

                let jsonDatas = JSON.parse(data)
                res.end(JSON.stringify(jsonDatas.booking))
            }
        )
    }
})

server.listen(PORT, () => {
    console.log(`server running ${PORT}` );
})
