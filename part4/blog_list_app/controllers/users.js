const bcrypt = require('bcrypt')
const userRouter = require('express').Router()
const User = require('../models/user')
// const logger = require('../utils/logger')

userRouter.get('/', async (request, response) => {
  const result = await User.find({}).populate('blogs', {
    user: 0,
    id: 0,
    likes: 0,
  })
  response.status(201).json(result)
})

userRouter.post('/', async (request, response) => {
  const { password, username, name } = request.body

  if (!password || password.length < 3) {
    return response
      .status(400)
      .json({ error: 'atleast 3 characters required for pasword' })
  }

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const user = new User({
    username,
    name,
    passwordHash,
  })

  const savedUser = await user.save()
  response.status(201).json(savedUser)
})

module.exports = userRouter
