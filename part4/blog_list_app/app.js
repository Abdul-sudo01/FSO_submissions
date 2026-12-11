const logger = require('./utils/logger')
const express = require('express')
const mongoose = require('mongoose')
const blogRouter = require('./controllers/blogs')
const userRouter = require('./controllers/users')
const config = require('./utils/config')
const loginRouter = require('./controllers/login')

const app = express()

app.use(express.json())

mongoose
  .connect(config.MONGODB_URI, { family: 4 })
  .then(() => logger.info('connected to mongodb'))

app.use('/api/blogs', blogRouter)
app.use('/api/users', userRouter)
app.use('/api/login', loginRouter)

module.exports = app
