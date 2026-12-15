const http = require('http')

const server = http.createServer((req,res)=>{
    res.end("Welcome to my first server")
})

server.listen(7001, ()=>{
    console.log("Server running at http://localhost:7001")
})