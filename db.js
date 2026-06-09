// this will make coonection between node.js and mongodb
const mongoose = require('mongoose');

// define the mongodb connection unit
const mongoURL =  "mongodb://localhost:27017/hotels"; // replace 'mydatabase' with your actual database name

mongoose.connect(mongoURL);

// get the default connection
// mongoose maintains a default connection object representing the connection to the database. This object is used to interact with the database and perform operations such as querying, inserting, updating, and deleting data.
const db = mongoose.connection;

// define event listners for the connection
db.on('connected', () => {
    console.log("hurraaaay! we are connected to mongodb");
});

db.on('error', (err) => {
    console.error("Error connecting to mongodb:", err);
});

db.on('disconected', () => {
    console.log("MongoDB connection disconnected");
});

// export the datbase connection
module.exports