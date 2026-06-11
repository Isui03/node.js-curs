const http = require('node:http')
const server= http.createServer((req,res)=>{
    console.log('request recibido')
    res.end('server dev-')
}) 
//server.listen(1234)
server.listen(0,()=> {
   console.log(`Server en puerto http://localhost:${server.address().port}`)
})