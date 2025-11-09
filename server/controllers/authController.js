const User = require('../models/User')
const generateToken = require('../utils/generateToken')
const asyncHandler = require('../utils/asyncHandler')

const createTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  })
}

const getSafeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  isAdmin: user.isAdmin,
  createdAt: user.createdAt,
})

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Please provide name, email, and password')
  }

  const userExists = await User.findOne({ email })

  if (userExists) {
    res.status(400)
    throw new Error('User already exists')
  }

  const user = await User.create({ name, email, password })
  const token = generateToken({ id: user._id })

  createTokenCookie(res, token)

  res.status(201).json({
    message: 'Registration successful',
    user: getSafeUser(user),
    token,
  })
})

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    res.status(400)
    throw new Error('Please provide email and password')
  }

  const user = await User.findOne({ email })

  if (!user || !(await user.matchPassword(password))) {
    res.status(401)
    throw new Error('Invalid credentials')
  }

  const token = generateToken({ id: user._id })
  createTokenCookie(res, token)

  res.json({
    message: 'Login successful',
    user: getSafeUser(user),
    token,
  })
})

const logoutUser = asyncHandler(async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  })

  res.json({ message: 'Logged out successfully' })
})

const getProfile = asyncHandler(async (req, res) => {
  res.json({ user: getSafeUser(req.user) })
})

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
}

