const Blog = require('../models/blog')
// const logger = require('./logger')

const initialBlogs = [
  {
    title: 'new_book',
    author: 'Abdul_rehman',
    url: 'demo_url',
    likes: 1000,
  },
  {
    title: 'book 2',
    author: 'Abdul_rehman',
    url: 'demo_url',
    likes: 100,
  },
  {
    title: 'book 3',
    author: 'Abdul_rehman',
    url: 'demo_url',
    likes: 1234,
  },
]

const blogsInDB = async () => {
  const result = await Blog.find({})
  return result.map((blog) => blog.toJSON())
}

module.exports = {
  blogsInDB,
  initialBlogs,
}
