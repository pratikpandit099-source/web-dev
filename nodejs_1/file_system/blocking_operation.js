const fs = require("fs")

console.log("1")

const result = fs.readFileSync("./test.txt","UTF-8")
console.log(result)
console.log("2")