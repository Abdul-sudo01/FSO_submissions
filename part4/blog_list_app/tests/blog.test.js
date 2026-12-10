const { test, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const helper = require('../utils/helper')
const app = require('../app')
const supertest = require('supertest')
const logger = require('../utils/logger')
const mongoose = require('mongoose')
const Blog = require('../models/blog')

const api = supertest(app)

beforeEach(async () => {
  await Blog.deleteMany({})

  const initialBlogs = helper.initialBlogs

  for (const eachBlog of initialBlogs) {
    const addBlog = new Blog(eachBlog)
    await addBlog.save()
  }
})

test('getting blogs from database', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  logger.info('response recieved :', response.body.length)
})

test('checking unique identity', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

  for (const eachBlog of response.body) {
    assert(eachBlog.id)
    assert.strictEqual(eachBlog._id, undefined)
  }
})

after(async () => {
  mongoose.connection.close()
})
