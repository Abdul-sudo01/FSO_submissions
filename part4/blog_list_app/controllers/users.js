const bcrypt = require('bcrypt')
const userRouter = require('express').Router()
const User = require('../models/user')

userRouter.get('/', async (request, response) => {
  const result = await User.find({})
  response.status(201).json(result)
})

userRouter.post('/', async (request, response) => {
  const { password, username, name } = request.body

  const saltRounds = 10
  const passwordHash = await bcrypt.hash(password, saltRounds)

  const savedUser = new User({
    username,
    name,
    passwordHash,
  })

  await savedUser.save()
  response.status(201).json(savedUser)
})

module.exports = userRouter
