let computer = { cpu: 12 };
let lenovo = {
    screen: "HD",
    __proto__: computer // we use __proto__ to access the properties of any object
    
};

let Hardware = {};

console.log(`lenovo`, lenovo.__proto__);



let genericCar = {tyres:4};

let tesla = {
    driver : "AI",

};
Object.setPrototypeOf(tesla, genericCar); // we can access to an property of an 
// any object
console.log(`tesla`,Object.getPrototypeOf(tesla))


const object = {}

object.property = 31;


console.log(object.hasOwnProperty("property")); 
// hasOwnProperty used to write boolean output 
// it cheaks is this property exists in a object  or not