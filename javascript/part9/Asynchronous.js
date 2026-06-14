console.log("Hello Pratik");

function chai() {
  console.log("I want chai"); 
}
// asynchronous means it prints values in async order 
setTimeout(() => {
  chai();
},2000);

for (let index = 0; index < 10; index++) {
  console.log(index);
}
