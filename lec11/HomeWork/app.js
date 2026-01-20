// 1. Write a js program to get a number from the user and print whether it is positive or negative.

// let a = prompt('Enter the number');

// if(a > 0){
//     console.log('positive');
// }else{
//     console.log('negative');
// }

// 2. Write a JS program to solve quadratic equations (use if, else if and else).
//     ax^2 + bx + c



// 3. Given P,R and T calculate Simple Interest.

// let P = 100;
// let R = 200;
// let T = 300;

// let SI = (P * R * T)/100;
// console.log("Simple Interest is :",SI);

// 4. Write a JS program that takes three numbers from the user and prints the greatest number.

// let a = parseInt(prompt('Enter the Number a'));
// let b = parseInt(prompt('Enter the Number b'));
// let c = parseInt(prompt('Enter the Number c'));

// if(a > b && a > c){
//     console.log(a);
// }else if(b > a && b > c){
//     console.log(b);
// }else{
//     console.log(c);
// }

// 5. Write a JS program that reads two floating-point numbers and tests whether they are the same up to three decimal places.
//     Test Data
//     Input floating-point number: 25.586
//     Input floating-point another number: 25.589
//     Expected Output :
//     They are different

// let a = parseFloat(25.586);
// let b = parseFloat(25.589);

// if(a == b){
//     console.log('They are same');
// }else{
//     console.log('They are different');
// }
// 6. Write a JS program to find the number of days in a month.

// let month = prompt('Enter The Month Name');
// switch(month){
//     case 'january' :
//         console.log(30);
//         break;
//     case 'febraury' :
//         console.log(28);
//         break;
//     case 'march' :
//         console.log(31);
//         break;
// }

// 7. Write a JS program that takes a year from the user and prints whether it is a leap year or not.

// const year = parseInt(prompt('Enter the year'));
// if(year % 4 == 0){
//     console.log('leap year');
// }else{
//     console.log('not a leap year');
// }
// 19.
// 	n=5

// 	*
// 	* *
// 	* * *
// 	* * * *
// 	* * * * *

// let n = 5;
// for(let i = 0; i < n; i++){
//     let s = "";
//     for(let j = 0; j <= i; j++){
//         s = s + "*";
//     }
//     console.log(s + "\n");
// }


// 20.
// 	n=5
	
// 	1
// 	1 2
// 	1 2 3
// 	1 2 3 4 
// 	1 2 3 4 5

let n = 5;
for(let i = 0; i < n; i++){
    let s = "";
    for(let j = 0; j <= i; j++){
        s = s + (j + 1);
    }
    console.log(s + "\n");
}
