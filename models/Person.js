const mongoose = require('mongoose');

// Define person's schema

const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    age: {
        type: Number,
    },

    work: {
        type: String,
        enum: ['chef', 'waiter', 'manager'],
        required: true
    },

    mobile: {
        type: Number,
        required: true
    },

    email: {
        type: String,
        unique: true,
        required: true
    },

    address: {
        type: String,
    },

    salary: {
        type: Number,
        required: true
    }
})

// now we will create person's model after making person Schema
// ✅ model name should be "Person" (no .js)
const Person = mongoose.model('Person', personSchema);

// ✅ export properly
module.exports = Person;