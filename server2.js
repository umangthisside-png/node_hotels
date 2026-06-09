const notes = require("./server3.js");

var _ = require("lodash");

//console.log("hello you again!");
var age = notes.age;
var result = notes.addoftwonos(age+100, 200);
//console.log("fucking sum is " +result);
//console.log(age);

var data = ["tann", "tannn", 1, 2, 3, 3];
var filter = _.uniq(data);
console.log(filter);
console.log(_.isString("tann"));
console.log(_.isString(69));