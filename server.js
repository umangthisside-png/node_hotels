// callback function

// function callBack(){
//     console.log("I am a callback function");
// }

// const add = function(a, b, callback){
//     var result = a + b;
//     console.log('result: ' + result);
//     callback();
// }

// add(80,19, callBack);

// other ways

// 1. add(2, 3, funvtion(){
// console.log("add completed")
// });

// 2. add(2, 3, () => console.log("add completed"));

// USING PACKAGES :
var fs = require('fs'); // used for sending a message by creating a different file
var os = require('os');

var user = os.userInfo();
console.log(user);
console.log(user.username);

fs.appendFile("greeting.txt", "hello "+ user.username + '!\n', ()=>{
    console.log("file is created");
}
);

// to see what these can do :
// console.log(os);
// console.log(fs);



