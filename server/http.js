const http = require('node:http')
const { findAviablePort } = require('./free-port.js')
const desiredPort= process.env.PORT ?? 3000

const server= http.createServer((req,res)=>{
    console.log('request recibido')
    res.end('server dev-')
}) 
//server.listen(1234)
findAviablePort(desiredPort).then(port => {
    server.listen(port, () => {
        // console.log(`Server en puerto http://localhost:${server.address().port}`)
        console.log(`Server en puerto http://localhost:${port}`)
    })
})