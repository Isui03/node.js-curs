const path = require('node:path')

//Barras separadoras segun sistma operativo
console.log(path.sep)

//unir rutas con path join
const filePath = path.join('content', 'subfolder', 'test.txt')
console.log(filePath)

const base = path.basename('/tmp/midu-secret-files/password.txt')
console.log(base)

const filename = path.basename('/tmp/midu-secret-files/password.txt', '.txt')
console.log(filename)

const extension = path.extname('image-goku.png')
console.log(extension)