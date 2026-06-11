//Solo modulos nativos con "Promesas"
const fs = require('node:fs/promises')

console.log('Leyendo el primer archivo____________________')
fs.readFile('./archivo.txt', 'utf-8')
.then(text => {
    console.log('Primer texto:', text);
})

console.log('Hacer cosas mientras se lee el archivo_______________')//Ejcucion antes del callback anterior 

console.log('Leyendo el segundo archivo_____________________')
fs.readFile('./archivo2.txt', 'utf-8')
.then(text =>{
    console.log('Segundo teto:', text);
} )

