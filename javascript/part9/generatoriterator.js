function* numberGenerator() { // this is generator function 
    // which returns first value when called first time and second value for second call
    yield 1
    yield 2
    yield 3
}
let gen = numberGenerator();
console.log(gen.next().value) // next() is a iterator 