const { lstat } = require("node:fs");

let array = ["green tea", "black tea", "chai", "oolong tea"]
let selectedTeas = []
for (let c = 0; c < array.length; c++) {
    if (array[c] === "chai") {
        
        break;
    }
        selectedTeas.push(array[c]);
    
    
}
console.log(selectedTeas)
//2
let cities = ["London", "New York", "Paris", "Berlin"]
let visitedCities = []

for (let i = 0; i < cities.length; i++) {
    if (cities[i] == "Paris") {
        continue;
        
    }
    visitedCities.push(cities[i])
    
}
console.log(visitedCities)

//3
let numbers = [1, 2, 3, 4, 5]
let smallNumbers = []

for (const num of numbers) {
    if (num == 4)
    {
        break;
        
    }
    smallNumbers.push(num)
    
}
console.log(smallNumbers)

//4
let chai = ["green tea", "black tea", "chai", "herbal tea", "oolong tea"];
let preferredTea = []
for (const tea of chai) {

    if (tea == "herbal tea") {
        continue;
    }
    preferredTea.push(tea)
    
}
console.log(preferredTea)
//6 
let worldCities = {
    "Sydney": 5000000,
    "Tokyo": 9000000,
    "Berlin": 3500000,
    "Paris": 2200000,
};

let largeCities = {}

for (const city in worldCities) {
    if (worldCities[city] < 3000000) {
       
    } continue;
    
    largeCities[city] = worldCities[city];
}

//7
let teaCollection = ["earl grey", "green tea", "chai", "oolong tea"];

let availableTea = [];

teaCollection.forEach(function(tea){
    if (tea === 'chai') {
        return;
    }
    availableTea.push(tea);
    
    
});
console.log(availableTea)

//8

let Cities = ["Berlin", "Tokyo", "Sydney"," Paris"]
let traveledCities=[]
Cities.forEach(function (city) {
    if (city == "Sydney") {
        return;
    }
    traveledCities.push(city);
    
});
console.log(traveledCities)

//9

let myNumbers = [2, 5, 7, 9]
let doubleNumbers = []
for (let i = 0; i < myNumbers.length; i++) {
    if (numbers[i] == 7) {
        continue
    
    }
    doubleNumbers.push(numbers[i] * 2);
    
    
}
console.log(doubleNumbers)
//10
let myTeas = ["chai", "green tea", "black tea", "jasmine tea", "herbal tea"];
let shortTeas = [];

for (const tea of myTeas) {
    if (tea.length > 10) {
        break
    }
    shortTeas.push(tea);
    
}
console.log(shortTeas)


