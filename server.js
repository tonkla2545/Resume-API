const express = require('express')
const morgan = require('morgan')
const {readdirSync } = require('fs')
const cors = require('cors')
require('dotenv').config();

const app = express()
//middleware
app.use(morgan('tiny'))
app.use(express.json()) //อ่าน JSON
app.use(cors())

readdirSync('./routes').map((item)=> 
    app.use('/api',require('./routes/'+item))) // map is loop

app.listen(5001,()=> console.log("Server is runing"))