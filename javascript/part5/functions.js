
// syntax is 
// function function name (parameter ){code block of function}
function greet(name) {
    console.log(`hello ${name}`)
}
greet("pratik") // we are passing argument


//1
function makeTea(typeOfTea) {
    return `Making ${typeOfTea}`;
    console.log(test);
}
let teaOrder = makeTea("lemon tea");
console.log(teaOrder)


//2
function orderTea(teaType) {
    
    function confirmOrder() {
        return `order confirmed for chai`;
    }
    return confirmOrder()
}
let orderconfirmation = orderTea("chai")
console.log(orderconfirmation)

//3
// this is the arrow function with name calculateTotal
// const calculateTotle = (price, quantity) =>  price * quantity  this is another way of writing arrow function if it is one line of code
const calculateTotle = (price, quantity) => {
    return price * quantity
    
}
let totalCost = calculateTotle(25, 20);
console.log(totalCost)

//4
function makeTea(typeOfTea) {
    return `makeTea:${typeOfTea}`
}

function processTeOrder(teaFunction) { //the function that takes function as a parameter is called a higher order function
    return teaFunction('earl grey')
}
let order = processTeOrder(makeTea)
console.log(order);
//5
function testTea(teaType) {
    
    
}

function createTeaMaker(name) {
    let score = 300
    return function (teaType) {
        return `Making ${teaType} `;
    };
    
}
let teaMaker = createTeaMaker()
let result = teaMaker("green tea")

console.log(result)