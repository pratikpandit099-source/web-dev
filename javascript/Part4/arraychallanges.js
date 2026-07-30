/* 
1. Declare an array named 'teaFlavours that contains the string 'green tea'
,'black tea' and 'oolong tea'. */
//1
let teaFlavours = ["green tea", "black tea","oolong tea"]

const firstTea= teaFlavours[0] 
console.log(firstTea)
//2
let cities = ["London", "Tokyo", "Paris", "New York"]

const favourateCity = cities[2]
console.log(favourateCity)

//3
let teaTypes = ["herbel tea", "white tea", "masala tea"]
teaTypes[2] = "Green Tea";
console.log(teaTypes);

//4
let citisVisited = ["Mumbai", "Sydney"]
citisVisited.push( "Berlin")
console.log(citisVisited)

//5 
let teaOrders = ["chai", "iced tea", "matcha", "earl grey","black tea"]
const lastOrder=teaOrders.pop("earl grey")
console.log(lastOrder)

//6
let popularTeas = ["green tea", "oolong tea", "chai"]

let softCopyTeas = popularTeas
console.log(softCopyTeas)
//7 
let topCities = ["Berlin", "Singapur", "New York"];
let hardCopyCities = topCities.slice();
topCities.pop();

console.log(topCities);

//8
let europianCities =["Paris","Rome"]
let asianCities = ["Tokyo", "Bangkok"]

let worldCities = europianCities.concat(asianCities);
// concat is used to add multiple arrays together
console.log(worldCities);

//9
let teaMenu = ["masala chai", "oolong tea", "green tea", "earl gray"];
let menuLength = teaMenu.length
console.log(menuLength);


//10
 let cityBucketList =["kyoto","London","Cape Town","Vancouver"]
let isLondonInList = cityBucketList.includes("London")
console.log(isLondonInList)
