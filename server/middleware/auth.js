const jwt = require('jsonwebtoken')

const JWT_SECRET = process.env.JWT_SECRET || 'emarket_secret_key_2026'

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith('Bearer '))
    return res.status(401).json({ message: 'No token provided. Please log in.' })

  const token = authHeader.split(' ')[1]
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token. Please log in again.' })
  }
}

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin')
    return res.status(403).json({ message: 'Access denied. Admins only.' })
  next()
}

module.exports = { verifyToken, requireAdmin, JWT_SECRET }