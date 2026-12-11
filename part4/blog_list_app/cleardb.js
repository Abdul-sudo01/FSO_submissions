require('dotenv').config()

const mongoose = require('mongoose')
const User = require('./models/user')
const Blog = require('./models/blog')

const clearMongoDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('connected to mongodb')

  await User.deleteMany({})
  await Blog.deleteMany({})
  console.log('all users & blogs are deleted successfully')

  await mongoose.connection.close()
}

clearMongoDB()
