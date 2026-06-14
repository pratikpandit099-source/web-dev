function person(age, name) {
    this.name = name
    this.age = age
    
}


function Car(make, model) {
    this.make = make
    this.model = model
}

let myCar = new Car("BMW", "M5");
console.log(myCar)

let myNewCar =  Car("tata", "safari")
console.log(myNewCar)

function Tea(type) {
    this.type = type
    
    this.describe = function () {
        return `this is cup of tea ${this.type}`;
    }
}
let tea = new Tea("lemon tea")
console.log(tea.describe())



function Animal(species) {
    this.species = species;
} 
Animal.prototype.sound = function(){
    return`${this.species} makes sound`
}
 let Dog = new Animal("Dog")
console.log(Dog.sound())
let Cat = new Animal("Cat");
console.log(Cat.sound());

function Drink(name) {
    if (!new.target) {
        throw new Error("Drink must be called with new keyword");
    }
    this.name = name;
}
let tea = new Drink("tea");
let cofee = Drink("cofee");
console.log(tea)

