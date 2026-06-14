const username = {
    firstname : "Pratik",
    isloggedin : "true",

}; // we can use const to declare a object means the size or space 
// in the memory is csame but the data is primitive ,we can change

username.firstname = "Mr. Pratik"
username.lastname = "Pandit"
console.log(username.firstname);
console.log(username.lastname);
console.log(username);
console.log(typeof username);

let today = new Date();
console.log(today.getDate());

let heros = ["a", "b", "c"];

let users = ["Pratik", "Pandit"];

console.log(users[0]);

console.log('1' + 1);

let isValue = "2abc"
console.log(typeof Number(isValue))
console.log(Number(undefined)) // NaN means Not a Number 