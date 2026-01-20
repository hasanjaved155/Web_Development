const colors = require('colors');
const greeting = "hello from node JS";
console.log(greeting.rainbow);

const givemejoke = require('give-me-a-joke');

givemejoke.getRandomDadJoke(function(joke){
    console.log(joke);
    console.log(joke.rainbow);
});

const figlet = require('figlet');

figlet("NodeJS", function(err,data){
    if(err){
        console.log("something went wrong...")
        console.dir(err);
        return;
    }
    console.log(data.rainbow);
});
