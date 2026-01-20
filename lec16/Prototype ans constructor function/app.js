// const person = {

// }

//person.__proto__ === Object.prototype;//true

// const arr = [1, 2, 3];

// const person = {
//     name: 'Vivek',
//     age: 22
// }

// const p1 = Object.create(person);

// const p2 = Object.create(p1);

//-------------------------------------------------

// function Person(name, age) {
//     console.log(this);// it will print window object
//     console.log(name);
//     console.log(age);
// }

// // Below both statements are equivalant
// //window.Person("Vivek", 22);
// Person("Vivek", 22);

//--------------------constructor function------------------------//

// function Car(name, price) {
//     this.name = name;
//     this.price = price;
//     this.startCar = function(){
//         console.log(`Starting a car ${this.name}`);
//     }
// }

// const c1 = new Car("BMW", 1000);
// const c2 = new Car("Ferrari", 2000);

// console.log(c1);
// console.log(c1.startCar());
// console.log(c2);
// console.log(c2.startCar());

//------------or----------------------//

function Car(name, price) {
    this.name = name;
    this.price = price;
}

Car.prototype.startCar = function () {
    console.log(`Starting a car ${this.name}`);
}

const c1 = new Car("BMW", 1000);
const c2 = new Car("Ferrari", 2000);

console.log(c1);
console.log(c1.startCar());
console.log(c2);
console.log(c2.startCar());