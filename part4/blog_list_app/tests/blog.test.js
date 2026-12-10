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
    assert.ok(eachBlog.id)
    assert.strictEqual(eachBlog._id, undefined)
  }
})

test('creating a new blog using POST request', async () => {
  const initialBlogs = await helper.blogsInDB()

  const blogToSave = {
    title: 'book4',
    author: 'Abdul_rehman',
    url: 'demo_url',
    likes: 10000,
  }

  await api
    .post('/api/blogs')
    .send(blogToSave)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const totalBlogs = await helper.blogsInDB()
  const uniqueTitle = totalBlogs.map((e) => e.title)

  assert(uniqueTitle.includes('book4'))
  assert.strictEqual(totalBlogs.length, initialBlogs.length + 1)
})

after(async () => {
  mongoose.connection.close()
})
