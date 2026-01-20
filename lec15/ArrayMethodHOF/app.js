//------------------------------------------1. map method

//const nums = [1,4,9,16,25,36];

// function squareRoot(num){
//     return Math.sqrt(num);
// }
// or

// const squareRoot = num => Math.sqrt(num);

// const SquareRoot = nums.map(squareRoot);
// console.log(SquareRoot);

//  const arr = [['name', 'abc'], ['age', 23], ['favColor', 'blue']];
// function element(num){
//     return {[num[0]] : num[1]};
// }

// const res = arr.map(element);
// ------ or

// const res = arr.map((num) => {
//     return { [num[0]]: num[1]};
// })
 //console.log(res);

//-----------------------------------------2.filter method

 //const nums = [1,2,3,4,5,6,7,8,10];

// function isEven(num){
//     return num % 2 == 0;
// }

// const evenNums = nums.filter(isEven);

//---- or 

// const evenNums = nums.filter((num) => {
//     return num % 2 == 0;
// })
//----or

// const evenNums = nums.filter((num) => num % 2 == 0);

//  console.log(evenNums);


// const manu = [
//     {
//         name: 'chicken tikka',
//         price: 200
//     },
//     {
//         name: 'daal makhni',
//         price: 200
//     },
//     {
//         name: 'garlic bread',
//         price: 400
//     },
//     {
//         name: 'egg curry',
//         price: 500
//     },
//     {
//         name: 'onion parantha',
//         price: 20
//     },
//     {
//         name: 'chicken biryani',
//         price: 100
//     }

// ];

// function isVeg(food){
//     if(food.name.toLowerCase().includes('egg') || food.name.toLowerCase().includes('chicken')){
//         return false;
//     }
//     return true;
// }

// const vegMenu = manu.filter(isVeg);
// console.log(vegMenu);


//-----------------------------------------3.reduce method

// const nums = [1,2,3,4,,5,6,7,8,9,10];

// const sum = nums.reduce((sum, val) => {
//     return sum + val;
// }, 0);

// console.log(sum);

// const menu = [
//     {
//         name: 'chicken tikka',
//         price: 200
//     },
//     {
//         name: 'daal makhni',
//         price: 200
//     },
//     {
//         name: 'garlic bread',
//         price: 400
//     },
//     {
//         name: 'egg curry',
//         price: 500
//     },
//     {
//         name: 'onion parantha',
//         price: 20
//     },
//     {
//         name: 'chicken biryani',
//         price: 100
//     }

// ];


// const total = menu.reduce((sum,val) => {
//     return sum + val.price; 
// },0);

//-------------or-------------//

// function callback(sum,food){
//     return sum + food.price;
// }
// const total = menu.reduce(callback,0);

// console.log(total);


//const arr1 = [[1,2,3], [4,5], [6,7,8]];


// function flattenArray(arr1) {
//     const res = [];
//     for (let num of arr1) {
//         if (Array.isArray(num)) {
//             res.push(...num);
//         } else {
//             res.push(num);
//         }
//     }
//     return res;
// }

// console.log(flattenArray(arr1));

// or


// const res1 = arr1.reduce((accumulator, val) => {
//     return accumulator.concat(val);
// }, []);

// console.log(res1);


//--------------------------------4.sort method

// const nums = [10,2,3,1,4,8,9,99];
// nums.sort((a,b) => a-b);

// console.log(nums);


// const menu = [
//     {
//         name: 'chicken tikka',
//         price: 200
//     },
//     {
//         name: 'daal makhni',
//         price: 200
//     },
//     {
//         name: 'garlic bread',
//         price: 400
//     },
//     {
//         name: 'egg curry',
//         price: 500
//     },
//     {
//         name: 'onion parantha',
//         price: 20
//     },
//     {
//         name: 'chicken biryani',
//         price: 100
//     }

// ];

// // or-----

// function compareFn(a,b){

//     return (a.price - b.price);
// }  

// menu.sort((a,b) =>{

//     return (a.price - b.price);
// } );

// menu.sort(compareFn);

// // menu.sort((a,b) => a.price - b.price);
//  console.log(menu);

//---------------------------------------5.find method

//const nums = [100, 200, 300, 400];
// function check(num){
//     return num === 200;
// }

// const ans = nums.find(check);

//------or---

// const ans = nums.find((num) => {
//     return num === 200;
// });

//----or

//const ans = nums.find((num) => num == 200);

//console.log(ans);
// const eggCurry = menu.find((food) => food.name === 'Egg Curry');
// console.log(eggCurry);

// ----------------------6.some method ---------------------- give boolean result


// const isEggCurryPresent = menu.some((food) => food.name === 'Chicken Curry');

// console.log(isEggCurryPresent);