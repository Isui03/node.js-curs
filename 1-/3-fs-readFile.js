//SYNC
// const fs = require('node:fs')

// console.log('Leyendo el primer archivo____________________')
// const primerText = fs.readFileSync('./archivo.txt' , 'utf-8')
// console.log(primerText);

// console.log('Leyendo el segundo archivo_____________________', 'utf-8')
// const segundoText  = fs.readFileSync('./archivo2.txt', 'utf-8')
// console.log(segundoText);

//ASYNC
const fs = require('node:fs')
const {promisify}= require('node:util') //Transformar un callback a una Promesa

const readFilePromise = promisify(fs.readFile)

console.log('Leyendo el primer archivo____________________')
readFilePromise('./archivo.txt', 'utf-8')
.then(text => {
    console.log('Primer texto:', text);
})

console.log('Hacer cosas mientras se lee el archivo_______________')//Ejcucion antes del callback anterior 

console.log('Leyendo el segundo archivo_____________________')
readFilePromise('./archivo2.txt', 'utf-8')
.then(text2 => {
    console.log('Segundo texto:', text2);
})


