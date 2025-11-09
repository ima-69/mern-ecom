const jwt = require('jsonwebtoken')
const asyncHandler = require('../utils/asyncHandler')
const User = require('../models/User')

const protect = asyncHandler(async (req, res, next) => {
  const { authorization } = req.headers
  let token = null

  if (authorization && authorization.startsWith('Bearer ')) {
    token = authorization.split(' ')[1]
  } else if (req.cookies?.token) {
    token = req.cookies.token
  }

  if (!token) {
    res.status(401)
    throw new Error('Not authorized, no token')
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-password')
    next()
  } catch (error) {
    res.status(401)
    throw new Error('Not authorized, token failed')
  }
})

const adminOnly = (req, res, next) => {
  if (req.user?.isAdmin) {
    return next()
  }

  res.status(403)
  throw new Error('Not authorized as admin')
}

module.exports = { protect, adminOnly }

