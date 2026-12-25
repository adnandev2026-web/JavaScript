// Object Destructuring

const user = {name:"niyas", age:30, isMarried: false, address:{pin:10}}

const {name, age, isMarried, address:{pin}} = user

// console.log(pin)


// array Destructuring

let data = undefined ?? 20
console.log(typeof data)