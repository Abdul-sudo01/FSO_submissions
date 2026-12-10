const blogRouter = require('express').Router()
const logger = require('../utils/logger')
const Blog = require('../models/blog')

blogRouter.get('/', async (request, response) => {
  logger.info('endpoint reached : GET /api/blogs')

  const blogs = await Blog.find({})
  logger.info('blogs fetched : ', blogs.length)
  response.json(blogs)
})

blogRouter.post('/', async (request, response) => {
  const blog = new Blog(request.body)

  const result = await blog.save()
  response.status(201).json(result)
})

module.exports = blogRouter
