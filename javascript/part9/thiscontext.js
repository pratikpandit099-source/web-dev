const Person = {
    
    name: "Pratik",
    greet() {
        console.log(`hi my name is ${this.name}`);
    },
}
Person.greet();

const greetFunction = Person.greet
greetFunction()

const bound = Person.greet.bind({ name: "john" })
bound()

// it always gives context to the variable 

//methods = bind,call and apply;