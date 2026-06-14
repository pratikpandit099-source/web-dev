const fs = require("fs");
const { setInterval } = require("timers/promises");

// sync...
//fs.writeFileSync("./test.txt", "hey there")
//Async... it required callback 
//fs.writeFile("./test.txt", "hey there", (err) => { });


//Sync....
// const result = fs.readFileSync("./contact.txt", "UTF-8")
// console.log(result)
//Async..
// fs.readFile("./contact.txt", "UTF-8", (err, result) => {
//     if (err) {
//         console.log('Error', err);
//     } else {
//         console.log(result);
//     }
// });


//sync...
fs.appendFileSync("./test.txt", ` hey there \n`); 
// fs.copyFileSync("./test.txt", "./copy.txt") // copying file
fs.unlinkSync("./copy.txt")// deleteing file



    



