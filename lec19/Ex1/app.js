const p = new Promise((resolve, reject) => {
    const num = Math.floor(Math.random() * 10);
    if(num % 2 == 0){
        resolve(`num is even : ${num}`);
    }else{
        reject(`num is odd : ${num}`);
    }
});

// p.then(function(msg){
//     console.log(`${msg}`)
// })
// .catch(function(err){
//     console.log(`${err}`)
// })
p.then((msg) => {
    console.log(`${msg}`)
})
.catch((err) => {
    console.log(`${err}`)
})