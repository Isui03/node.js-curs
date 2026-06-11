//Argumentos de entrada
// console.log(process.argv) 

//controlar el proceso y su salida
// process.exit(0) //0 es que todo ha ido bien, cualquier otro numero es un error

//podemos controlar eventos
// process.on('exit', (code)=>{
//     console.log('Proceso terminado:',code)
// })

//current working directory
console.log(process.cwd())

//plataform
// console.log(process.env.NODE_ENV)
console.log(process.env.PEPITO ) //Variable de entorno

