const mongoose = require('mongoose')
require('dotenv').config();

// define a mongodb connection url
// const mongoURL = "mongodb://127.0.0.1:27017/myappdb"  // - local 
const mongoURL = process.env.MONGODB_URL// mongo db connection

// it has admin db

mongoose.connect(mongoURL)

// now gettign the connection
//  mongo db maintains a default connnection
const db = mongoose.connection;

//  define event listeners for db connections
db.on('connected', () => {
    console.log('Connected to mongodb server succesfully.');
})

db.on('error', (error) => {
    console.error('MongoDB connection error:', error);
});


db.on('disconnected', () => {
    console.log('Disconnected db');
})

db.once('open', () => {
    console.log("MongoDB connection open.");
});


//  finally export the coonection to use in other parts
module.exports = db;