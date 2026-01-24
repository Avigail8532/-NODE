const express = require('express');
const mongoose = require('mongoose')

require("dotenv").config()

const app = express();
app.use(express.json());

const recipeRoutes = require('./routes/recipeRoutes');
const authRoutes = require('./routes/authRoutes');
const errMW = require('./middleware/errorMW')
const verifyJWT = require('./middleware/authMiddleware')
const connectDB = require("./config/db")

app.use("/auth",authRoutes)
app.use("/recipes",verifyJWT,recipeRoutes);

app.use(errMW)

connectDB()

mongoose.connection.once('open', () => {
console.log('Connected to MongoDB')
app.listen(3000, () => console.log(`Server running on port 3000`)) 
})

mongoose.connection.on('error', err => {
console.log(err)
})