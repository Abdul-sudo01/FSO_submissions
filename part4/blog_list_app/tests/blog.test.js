const { test, describe, after } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')
const app = require('../app')
const supertest = require('supertest')
const logger = require('../utils/logger')
const mongoose = require('mongoose')

const api = supertest(app)

test('getting blogs from database', async () => {
  logger.info('sending get request to api/blogs')

  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  logger.info('response recieved :', response.body)
})

after(async () => {
  mongoose.connection.close()
})
