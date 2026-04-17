const express = require('express')
const router = express.Router()
const { v4: uuidv4 } = require('uuid')
const db = require('../models/db')
const { verifyToken, requireAdmin } = require('../middleware/auth')

// POST create order (any logged-in user)
// POST /api/orders
router.post('/', verifyToken, (req, res) => {
  const { products, totalPrice, address, phone, paymentMethod } = req.body

  if (!products || !products.length || !totalPrice || !address)
    return res.status(400).json({ message: 'Products, total price and address are required.' })

  const user = db.prepare('SELECT id, name, email FROM users WHERE id = ?').get(req.user.id)
  if (!user) return res.status(404).json({ message: 'User not found.' })

  const id = uuidv4()
  db.prepare(`
    INSERT INTO orders (id, user_id, user_name, user_email, products, total_price, address, phone, payment_method, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    req.user.id,
    user.name,
    user.email,
    JSON.stringify(products),
    totalPrice,
    address,
    phone || '',
    paymentMethod || 'momo',
    'pending'
  )

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(id)
  res.status(201).json({ order: { ...order, products: JSON.parse(order.products) } })
})

// GET my orders (logged-in user sees their own orders)
// GET /api/orders/my
router.get('/my', verifyToken, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id)
  res.json({ orders: orders.map(o => ({ ...o, products: JSON.parse(o.products) })) })
})

// GET all orders (admin only)
// GET /api/orders
router.get('/', verifyToken, requireAdmin, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all()
  res.json({ orders: orders.map(o => ({ ...o, products: JSON.parse(o.products) })) })
})

// PATCH update order status (admin only)
// PATCH /api/orders/:id/status
router.patch('/:id/status', verifyToken, requireAdmin, (req, res) => {
  const { status } = req.body
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
  if (!validStatuses.includes(status))
    return res.status(400).json({ message: 'Invalid status.' })

  const existing = db.prepare('SELECT id FROM orders WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ message: 'Order not found.' })

  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, req.params.id)
  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id)
  res.json({ order: { ...order, products: JSON.parse(order.products) } })
})

module.exports = router
