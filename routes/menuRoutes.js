const express = require('express')
const router = express.Router();
const MenuItems = require('./../models/Menu');

router.post('/', async (req, res) => {
    try {
        const menu = req.body;
        const newMenuItems = new MenuItems(menu);
        const savedMenu = await newMenuItems.save();
        console.log('menu items saved.')
        res.status(200).json(savedMenu);
    } catch (error) {
        console.log('Error on fetching - collecting/saving menu:', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
})

router.get('/', async (req, res) => {
    try {
        // take the menu iems from the database
        const menuItems = await MenuItems.find();
        console.log('Menu items for you... babe');
        res.status(200).json(menuItems);

    } catch (error) {
        console.log('Error on fethcing menu items', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
})



router.get('/:taste', async (req, res) => {
    try {
        const tasteType = req.params.taste;

        if (tasteType === 'Sweet' || tasteType === 'Sour' || tasteType === 'Spicy') {
            const response = await MenuItems.find({ taste: tasteType })
            console.log('response fetched');
            res.status(200).json(response);
        } else {
            res.status(404).json({ error: 'Invalid tastetype' })
        }

    } catch (error) {
        console.log('Error on fethcing taste', error);
        res.status(500).json({ error: 'Internal server error.' });
    }
})


module.exports = router;