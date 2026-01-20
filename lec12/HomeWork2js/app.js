// 1.You are given a number n .print all the even numbers upto n.


// ans:
// let n = parseInt(prompt('Enter the number'));
// for(let i = 1; i <= n; i++){
//     if(i % 2 == 0){
//         console.log(i);
//     }
// }

// 2.You are given a number n . find sum of all the numbers upto n.


// ans:
// let sum = 0;
// let n = parseInt(prompt('Enter the number'));
// for(let i = 1; i <= n; i++){
//    sum += i; 
// }
// console.log(sum);
    

// 3.You are given a number n. Reverse all the digit in a number
//     e.g.1->  = 54123 
//     anss = 32145

//     e.g.2-> 67491
//         ans = 19476

// ans :
// let num = parseInt(prompt('enter the num'));

// let ans = 0;
// while(num > 0){
//     let rem = parseInt(num % 10);
//     ans = ans * 10 + rem;
//     num = parseInt(num / 10);
// }
// console.log(ans);

// 4.You are given a number n. You have to print the table for that number.
// ans :
// let n = parseInt(prompt('enter the num'));
// for(let i = 1; i <= 10; i++){
//     console.log(n + " * " + i + " = " + n * i);
// }

// 5.You are given a number n. You have to check whether the number is palindrome
// let num = prompt('enter the num');
// let i = 0;
// let j = num.length - 1;
// let count = 0;
// while(i <= j){
//     if(num[i] != num[j]){
//         count++;
//         break;
//     }
//     i++;
//     j--;
// }
// if(count != 0){
//     console.log('string is not palindrome');
// }else{
// console.log('string is palindrome');
// }

// 6.You are given a number n . You have to check whether the given number is armstrong number

//     e.g : 371
        
//         27+343+1 =>371 - is a armstrong number
// ans:
// let n = parseInt(prompt('enter n'));
//  let l=0;
//  let a = n;
//   while(a>0) {
//      a = parseInt(a / 10);
//       l++;
//      }

// or l is

// const l = n.toString().length;
//          let temp=n;
//          let sum=0;
//          while(n>0){
//              let rem= n%10;
//             //  sum = sum + Math.pow(rem,l);
//             sum = sum + rem ** l;  
//              n = parseInt(n / 10);
//          }
//          if(temp==sum){
//              console.log('true');
//          }else{
//              console.log('false');
//          }

// 7.Print all the factors of a given number.
// let num = parseInt(prompt('enter the number'));
// console.log('number is : ' + num);
// console.log('factors are : ')
// for(let i = 2; i <= num; i++){
//         if(num % i == 0){
//             console.log(i);
//         }
//     }

// 8.Convert given temprature in celcius to Fahrenheit (Google the formula)
//°F = °C × (9/5) + 32.
// let c = parseInt(prompt('enter the degree celcius'));
// let f = parseFloat(c * (9 / 5) + 32);
// console.log(f);

// 9.You are given two numbers n and m. find the sum of all numbers in this range(n and m including).
// let sum = 0;
// let n = parseInt(prompt('Enter the number'));
// let m = parseInt(prompt('Enter the number'));
// for(let i = n; i <= m; i++){
//    sum += i; 
// }
// console.log(sum);

// 10.You are given a string = "This fox jumps over a white lazy dog"
//                             "dog lazy white a over jumps fox This"

// const sentence = "This fox jumps over a white lazy dog";
// console.log(sentence);
// const words = sentence.split(' ');
// words.reverse();
// const reversedSentence = words.join(' ');
// console.log(reversedSentence);

// 11.You are given a string = "This fox jumps over a white lazy dog"
//                             "sihT xof spmuj revo a etihw yzal god"

// const sentence = "This fox jumps over a white lazy dog";
// console.log(sentence);
// const words = sentence.split(' ');
// for(let i = 0; i < words.length; i++){
//     let word = words[i];
//     let wor = word.split('');
//     wor.reverse();
//     const reversedword = wor.join('');
//     words[i] = reversedword;
// }

// const reversedSentence = words.join(' ');
// console.log(reversedSentence);

// or 

const sentance = "This fox jumps over a white lazy dog";
const words = sentance.split(' ');
const res = [];

for (let word of words) {
    const reversedWord = word.split("").reverse().join("");
    res.push(reversedWord);
}

console.log(res.join(" "));