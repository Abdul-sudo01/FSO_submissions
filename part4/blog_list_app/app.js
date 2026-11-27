const express = require('express')
const mongoose = require('mongoose')
const blogRouter = require('./controllers/blogs')
const config = require('./utils/config')

const app = express()

app.use(express.json())

mongoose.connect(config.MONGODB_URI, { family: 4 })

app.use('/api/blogs', blogRouter)

module.exports = app
