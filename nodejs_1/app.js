// commonjs , every file is a module
// module - Encapsulates code

const names = require('./2_names.js')
const sayHI = require('./3_utils.js')
const data = require('./4_alternative.js')
console.log(data)
console.log(names)

//  sayHI("Pratik")
 sayHI(names.peter)
 sayHI(names.john)