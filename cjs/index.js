// console.log('holaaa');
// console.info('primera prueba node');
// console.error('error en la prueba');

// console.log(window); // Esto generará un error porque 'window' no está definido en Node.js
// console.log(globalThis) // Una variable global en toda nuestra aplicacion

//CommonJS require module
const { sum } = require('./sum')
console.log(sum(1, 3))
