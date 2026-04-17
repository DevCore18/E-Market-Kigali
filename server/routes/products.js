const express = require('express')
const router = express.Router()
const { v4: uuidv4 } = require('uuid')
const db = require('../models/db')
const { verifyToken, requireAdmin } = require('../middleware/auth')

// GET all products (public)
router.get('/', (req, res) => {
  const products = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all()
  res.json({ products })
})

// GET single product (public)
router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  if (!product) return res.status(404).json({ message: 'Product not found.' })
  res.json({ product })
})

// POST create product (admin only)
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { name, price, image, description, category, stock } = req.body
  if (!name || !price) return res.status(400).json({ message: 'Name and price are required.' })
  const id = uuidv4()
  db.prepare('INSERT INTO products (id, name, price, image, description, category, stock) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
    id, name, price, image || '', description || '', category || '', stock || 0
  )
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(id)
  res.status(201).json({ product })
})

// PUT update product (admin only)
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const { name, price, image, description, category, stock } = req.body
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ message: 'Product not found.' })
  db.prepare('UPDATE products SET name=?, price=?, image=?, description=?, category=?, stock=? WHERE id=?').run(
    name, price, image, description, category, stock, req.params.id
  )
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  res.json({ product })
})

// DELETE product (admin only)
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const existing = db.prepare('SELECT id FROM products WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ message: 'Product not found.' })
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id)
  res.json({ message: 'Product deleted.' })
})

module.exports = router