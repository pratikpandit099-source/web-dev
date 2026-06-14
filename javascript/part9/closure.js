function count() {
    let counter = 0;
    return function () {
        counter++;
        return counter;
    }
}
let i = count()
console.log(i()); // console.log(i) cause i stores the returned function in it
// in closure a function is returned inside another function
// when main function is called and then child function then data of main function is retained in memory