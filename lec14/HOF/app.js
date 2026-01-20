// function a(x, y) {
//     return z;
// }

// if x, y, or z are also functions then function a is a HOF . 


// function sayHello() {
//     console.log(`Hello World`);
// }

// function greet(func) {
//     func();
// }

// greet(sayHello);

function fun() {
    return function () {
        console.log('inside anonymous function');
    }
}

const f = fun();

f();
