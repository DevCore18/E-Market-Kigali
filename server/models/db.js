const Database = require('better-sqlite3')
const bcrypt = require('bcryptjs')
const path = require('path')
const { v4: uuidv4 } = require('uuid')

const db = new Database(path.join(__dirname, '../../database.sqlite'))

db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT,
    description TEXT,
    category TEXT,
    stock INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    user_name TEXT,
    user_email TEXT,
    products TEXT NOT NULL,
    total_price REAL NOT NULL,
    address TEXT NOT NULL,
    phone TEXT,
    payment_method TEXT DEFAULT 'momo',
    status TEXT DEFAULT 'pending',
    created_at TEXT DEFAULT (datetime('now')),
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`)

// Seed admin
const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@emarket.com')
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin123', 10)
  db.prepare('INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)').run(
    uuidv4(), 'Admin', 'admin@emarket.com', hashedPassword, 'admin'
  )
  console.log('✅ Admin account created: admin@emarket.com / admin123')
}

// Seed products
const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get()
if (productCount.count === 0) {
  const sampleProducts = [
    { name: 'Luxury Cotton Sheets', price: 12000, category: 'Sheets', description: 'Premium 100% cotton sheets for ultimate comfort.', stock: 20 },
    { name: 'Silk Pillowcase Set', price: 8000, category: 'Pillowcases', description: 'Smooth silk pillowcases for luxurious sleep.', stock: 15 },
    { name: 'Bamboo Duvet Cover', price: 15000, category: 'Duvets', description: 'Eco-friendly bamboo duvet, breathable and soft.', stock: 10 },
    { name: 'Fleece Blanket', price: 9000, category: 'Blankets', description: 'Warm cozy fleece blanket perfect for cool nights.', stock: 25 },
  ]
  const insert = db.prepare('INSERT INTO products (id, name, price, category, description, stock, image) VALUES (?, ?, ?, ?, ?, ?, ?)')
  sampleProducts.forEach(p => {
    insert.run(uuidv4(), p.name, p.price, p.category, p.description, p.stock,
      `https://placehold.co/400x300/dbeafe/1e40af?text=${encodeURIComponent(p.name)}`)
  })
  console.log('✅ Sample products seeded')
}

module.exports = db