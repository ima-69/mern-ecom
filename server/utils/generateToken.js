const jwt = require('jsonwebtoken')

const generateToken = (payload, options = {}) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET missing from environment')
  }

  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '7d',
    ...options,
  })
}

module.exports = generateToken

