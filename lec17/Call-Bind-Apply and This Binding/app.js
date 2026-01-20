//---------------------------Implicit binding

// const obj = {
//     favColor: {
//         getFavColor: function () {
//             console.log('Inside Fav Color');
            
//         }  
//     },
//     person: function () {
//         console.log(this);// here this is 'obj' that's why it will print whole obj
//     }
// }

//obj.person();
//console.log(obj.favColor);
//obj.favColor.getFavColor();

//-----------------------------Explicit binding or // Call,Bind and Apply method-----------------------------//

function javed(name,age){
    console.log(this);
    this.name = name;
    this.age = age;
}

const a = {
    l : 10,
    m : true
}
//javed('jack',24);

//javed.call(a,'jack',24);

const f = javed.bind(a);

//f('jack',24);

//----------------------------------
function sayHello(name,age){
    console.log(this);
    console.log(name);
    console.log(age);
}

const obj = {
    a: 10,
    l: true
}

//sayHello.call(obj,"vivek",22);

//const f = sayHello.bind(obj);
//..
//..
//..
//f("rahul",22);

// sayHello();


const arr1 = [1,2,3];
const arr2 = [3,4,5];

console.log(arr1.push.apply(arr1,arr2));
console.log(arr1);


//-----------------------------example-------------------------------//

// function Product(name,price){
//     this.name = name;
//     this.price = price;
// }

// function electronicGadget(name,price,isDC){
//     this.isDC = isDC;
//     Product.call(this,name,price);
// }

// const p1 = new electronicGadget("mb",2000,false);
// console.log(p1);