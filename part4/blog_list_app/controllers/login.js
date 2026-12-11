const bcrypt = require('bcrypt')
const User = require('../models/user')
const jwt = require('jsonwebtoken')
const loginRouter = require('express').Router()

loginRouter.post('/', async (request, response) => {
  const { username, password } = request.body

  const user = await User.findOne({ username })
  const userPassword =
    user === null ? false : await bcrypt.compare(password, user.passwordHash)

  if (!(user && userPassword)) {
    return response
      .status(401)
      .json({ error: 'incorrect username or password' })
  }

  const userForToken = {
    username,
    id: user._id,
  }
  const token = jwt.sign(userForToken, process.env.SECRET, {
    expiresIn: 60 * 60,
  })

  response.status(200).json({ token, username: user.username, name: user.name })
})

module.exports = loginRouter
