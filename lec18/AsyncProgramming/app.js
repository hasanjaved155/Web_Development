//console.log('start');


// function delay(){
//     for(let i = 1; i <= 5; i++){
//     const x = new Date().getTime();
//     while(new Date().getTime() < x + 1000){}
//     }

//     fun();
// }
//delay();

//setTimeout(fun,5000);

// const id = setInterval(fun,1000);

// setTimeout(() => {
//     clearInterval(id);
// },10000);


// function fun(){
//     console.log('inside fun');
// }


// console.log('end');

//============================================================

// another example============

console.log('start');
function callback(){
    console.log('inside callback');
}

setTimeout(callback,1000);
console.log('end');
// while(true){
//     console.log('inside while loop')
// }
