//.js => usa por defecto CommonJs
//.mjs => para utilizar ES moudules
//.cjs =>para utlizar CommonJS

import {sum, rest, multi} from './sum.mjs'

console.log(sum(34,9))
console.log(rest(878,56))
console.log(multi(7,13))