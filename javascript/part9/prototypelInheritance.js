function Person(Name) {
    this.Name = Name;
}

Person.prototype.greet = function () {
    console.log(`hello my name is ${this.Name}`);
}
let pratik = new Person("Pratik");
pratik.greet();

// inheritance inside prototype called prototypel inheritance
