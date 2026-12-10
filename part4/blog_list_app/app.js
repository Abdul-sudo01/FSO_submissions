const logger = require('./utils/logger')
logger.info('Checkpoint 2 : app.js loading...')

const express = require('express')
const mongoose = require('mongoose')
const blogRouter = require('./controllers/blogs')
const config = require('./utils/config')

const app = express()

app.use(express.json())

mongoose
  .connect(config.MONGODB_URI, { family: 4 })
  .then(() => {
    logger.info('connected to mongodb')
  })
  .catch((error) =>
    logger.error('error connecting to mongodb :', error.message),
  )

app.use('/api/blogs', blogRouter)

module.exports = app
