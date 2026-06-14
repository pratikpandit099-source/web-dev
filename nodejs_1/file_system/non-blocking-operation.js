// Asynchronus...
const fs = require("fs");


console.log("1")
fs.readFile("./test.txt", "UTF-8", (err, result) => {
    if(err) {
        console.log("Error", err)
    } else {
        console.log(result)
    }
});
console.log("2")
// 
const os = require("os")
console.log(os.cpus().length)
