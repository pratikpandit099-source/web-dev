//1
let sum = 0;
let i = 0

while (i <= 5) {
    sum += i;
    i++;
    
}
console.log(sum)
//2
let countdown = [];
let j = 6
while (j >= 1) {
    j--
    countdown.push(j);
}


console.log(countdown)
//3
// let teaCollection = []
//  let tea 
// do {
//    tea = prompt('Enter your favourite tea(type "stop" to finish)')
//     if (tea !== "stop") {
//         teaCollection.push(tea)
        
//    }
// } while (tea !== "stop");
//4

let total = 0
let k = 1
do {
    total += k;
    k++;
    
} while (k < 4);
console.log(total)

//5
let multipliedNumbers = []
let numbers = [2, 4, 6]

for (let l = 0; l < numbers.length; l++) {
    mul = numbers[l] * 2
    multipliedNumbers.push(mul)
    
}
console.log(multipliedNumbers)

//6
let cities = ["Paris", "New York", "Tokyo", "London"]
let myList = []
for (let l = 0; l < cities.length; l++) {
    const myCities = cities[l];
    myList.unshift(myCities)
    
}
console.log(myList)