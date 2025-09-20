const express = require('express')
const router = express.Router();
const Person = require('./../models/Person')

router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newPerson = new Person(data);
        const savedPerson = await newPerson.save();  // ✅ async/await
        console.log('data saved successfully.');
        res.status(200).json(savedPerson);
    } catch (error) {
        console.log('Error on saving person :', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

router.get('/', async (req, res) => {
    try {
        // to take data from the database
        const data = await Person.find();
        console.log('data is here..');
        res.status(200).json(data);
    } catch (error) {
        console.log('Error on taking data:', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
})

router.get('/:workType', async (req, res) => {
    try {
        const workType = req.params.workType; // extract teh wrok form the url
        if (workType == 'chef' || workType == 'manager' || workType == 'waiter') {
            const response = await Person.find({ work: workType });
            console.log('response fetched');
            res.status(200).json(response);

        } else {
            res.status(404).json({ error: 'Invalid work type' })
        }
    } catch {
        console.log('Error on fethcing work', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
})


module.exports = router;