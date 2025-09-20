const express = require('express');
const app = express();
require('dotenv').config();

const bodyParser = require('body-parser')
// now we will use middleware 'use' 
app.use(bodyParser.json())


app.get('/', (req, res) => {
    res.send("Welcome to the server");

})


// import the router
const personRoutes = require('./routes/personRoutes')
const menuRoutes = require('./routes/menuRoutes')

//  use the router
app.use('/person', personRoutes)
app.use('/menu', menuRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("server is running on port localhost:3000 ...")
})

