// Number 

let balance = 120;
let anotherbalance = 123;

// console.log(balance);
// console.log(anotherbalance.valueof());

console.log(typeof anotherbalance);
console.log(typeof balance);

//boolean
let isActive = true;
let isReallyactive = new Boolean(true);

// Null and Undefined

let firstName = null;
let lastName = undefined;

console.log(firstName);
console.log(lastName);

//String

let myString = "Hello";
let myStringOne = "Hola Amigo";
let userName = "Pratik";

let oldString = myString + " "+ myStringOne;
console.log(oldString);

let greetmessage =` Hello ${userName}  !`;
console.log(greetmessage);

let demoone = `value is ${2*2}`;
console.log(demoone);


//  Symbol():- it creats unique symbol everytime
let sm1 = Symbol("Pratik");
let sm2 = Symbol("Pratik");
console.log(sm1);