//MODULO IMPORTANTE DE NODEJS
//fs = file system
const fs = require('node:fs')// Siempre usar "node:"

const stats = fs.statSync('./archivo.txt')
console.log(
    stats.isFile(), // si es un fichero
    stats.isDirectory(), // si es un directorio
    stats.isSymbolicLink(), //si es un enlance simbolico 
    stats.size, //tamaño del archico en bytes
)