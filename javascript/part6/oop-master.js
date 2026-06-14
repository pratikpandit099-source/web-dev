let car = {
    make: "BMW",
    model: "M5",
    year: "2016",

    start: function () {
        return `${this.make} car got started in ${this.year}`;
    },

};
// console.log(car.start());

 function Person(name,age){
     this.name = name;
     this.age = age;
 }
let john = new Person("john", 20);
// console.log(john.age);

//prototypel change

function Animal(type) {
    this.type = type;
    
}
Animal.prototype.speak = function () {
    return `${this.type} makes a sound`
}
Array.prototype.pratik= function(){
    return`Custom method ${this}` 
}

let myArray = [1, 2, 3] 
// console.log(myArray.pratik());
let myNewArray = [1, 2, 3, 4, 5, 6, 7, 8, 9]
// console.log(myNewArray.pratik())


// # inheritance: class inherites the properties and charctristics of a another class 
// function inside the class referes to the method

class Vehicle {
    constructor(make, model) {
        this.make = make;
            this.model = model;
    }
    start() {
        return`${this.model} is a car from ${this.make}` // this are a funtion without function keyword 
    }
}
class Car extends Vehicle{
    drive() {
        return`${this.make}: this is an inheritance example`
    }
}
let myCar = new Car("Tata", "Nano");
// console.log(myCar.start());
// console.log(myCar.drive())

let vehOne = new Vehicle("BMW", "M5");
// console.log(vehOne.start());
// console.log(vehOne.drive());

// Encapsulation: restricting the direct access of a data

class bankBalance {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
        return this.#balance;
    }
    getbalance() {
        return`$ ${this.#balance}`
    }
}
let account = new bankBalance();
account.deposit(500);
// console.log(account.#balance());

// Abstraction: Hiding the complex implementation details and show the only necessary content

class coffeeMachine{

    start() {
        // in this method it calls database but users only khow about basic things
        //complex calculations
        return`Machine starting...`
    }
    brewCoffee() {
        return`Brewing coffee..`
    }
    pressStartButton() {
       let msg1= this.start();
        let msg2 = this.brewCoffee();
        return`${msg1} \n${msg2}`
    }
}
let myMachine = new coffeeMachine();
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());
console.log(myMachine.pressStartButton());


// polymorphism: describing one thing in many form 

class bird{
    fly() {
        return`Flying....`
    }
} 

class penguin extends bird {
  fly() {
    return `penguin can't fly..`;
  }
}
class sparrow extends bird{
    fly() {
        retuen`sparrow can fly`
    }
}
let Bird = new bird();
let Penguin = new penguin();
let Sparrow = new sparrow();
// console.log(Bird.fly())
// console.log(Penguin.fly())

//static  are the special type of method which can only 
//called by class name  
class calculator {
    static add(a, b) {
        return a + b;
    }
}
console.log(calculator.add(2, 5))


//Getters and Setters

class employee {
    #salary;
    constructor(name, salary) {
        if (salary < 0) {
            throw new Error("salary cannot be negative");
        }
        this.name = name;
        this._salary = salary;
    }

    get salary() {
        return `you are not allowed to see salary`;

    };
    set salary(value) {
        if (value < 0) {
            console.error("Invalid Salary")
        } else {
            this._salary = value;
        }
    }
}
let newSalary = new employee("Alice",50000);
console.log(newSalary.salary)