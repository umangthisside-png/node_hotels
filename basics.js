// var a = 5; // let can also be used instead of var
// var b = 90
// var c = a + b;
// console.log("hello you");
// console.log(c);
// const name = "umang"; // value must be assigned in const and once assigned it cannot be changed

// // array
// const movies = ["godfather", "the dark knight", "inception"];
// console.log(movies);
// movies.push("interstellar"); // adding a new element to the array
// console.log(movies);
// console.log(movies[1]); // accessing an element of the array

// // if else


//     var hour = 77;
// if(hour > 90){
//     console.log("good morning");
// }
// else console.log("fuck off");

// var count = 10;
// for(var i=1 ; i <= count ; i++){
//     console.log(i);
// }

// OBJECT : used to store data
// const person = {
//     name: "sam",
//     age: 30, 
//     isStudent : false, 
//     hobbies : ["reading","swimming", "sleeping"]

// };
// //console.log(person)
// console.log(person.name)

// FUNCTON
// const ages = [10,20,25,100,99]
// const result = ages.filter(checkAge)

// function checkAge(age){
//     return age <= 18;
// }
// console.log(result);

// TO TAKE INPUT FROM USER
const prompt = require("prompt-sync")();
const age = prompt("please enter your age: ");
if (age < 10){
    console.log("fuck off kid");
}
else{
    console.log("still fuck off");
}


