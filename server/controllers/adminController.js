const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Review = require('../models/Review');
const { Op } = require('sequelize');

exports.getDashboard = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    
    // Sales metrics
    const todayOrders = await Order.sum('totalAmount', {
      where: {
        createdAt: { [Op.gte]: today },
        paymentStatus: 'completed'
      }
    });
    
    const weekOrders = await Order.sum('totalAmount', {
      where: {
        createdAt: { [Op.gte]: weekAgo },
        paymentStatus: 'completed'
      }
    });
    
    const monthOrders = await Order.sum('totalAmount', {
      where: {
        createdAt: { [Op.gte]: monthAgo },
        paymentStatus: 'completed'
      }
    });
    
    // Order counts by status
    const ordersByStatus = await Order.findAll({
      attributes: ['status', [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']],
      group: ['status'],
      raw: true
    });
    
    // New customers
    const newCustomers = await User.count({
      where: {
        createdAt: { [Op.gte]: weekAgo },
        role: 'customer'
      }
    });
    
    // Total products
    const totalProducts = await Product.count();
    
    // Low stock alerts
    const lowStockProducts = await Product.findAll({
      where: { stock: { [Op.lte]: 10 } },
      limit: 10
    });
    
    res.json({
      sales: {
        today: todayOrders || 0,
        week: weekOrders || 0,
        month: monthOrders || 0
      },
      ordersByStatus,
      newCustomers,
      totalProducts,
      lowStockAlerts: lowStockProducts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.manageProducts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;
    
    const { count, rows } = await Product.findAndCountAll({
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      products: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const { name, description, price, material, size, color, stock, images } = req.body;
    
    const product = await Product.create({
      name,
      description,
      price,
      material,
      size,
      color,
      stock,
      images: images || []
    });
    
    res.status(201).json({
      message: 'Product added successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    await product.update(req.body);
    
    res.json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    await product.destroy();
    
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const offset = (page - 1) * limit;
    
    const where = {};
    if (status) where.status = status;
    
    const { count, rows } = await Order.findAndCountAll({
      where,
      offset,
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
      include: [{ model: User, attributes: ['firstName', 'lastName', 'email'] }]
    });
    
    res.json({
      orders: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnalytics = async (req, res) => {
  try {
    const revenue = await Order.sum('totalAmount', {
      where: { paymentStatus: 'completed' }
    });
    
    const orderCount = await Order.count();
    const customerCount = await User.count({ where: { role: 'customer' } });
    const productCount = await Product.count();
    
    const topProducts = await Order.findAll({
      attributes: [[require('sequelize').fn('COUNT', require('sequelize').col('id')), 'orderCount']],
      group: ['items'],
      order: [[require('sequelize').fn('COUNT', require('sequelize').col('id')), 'DESC']],
      limit: 5,
      raw: true
    });
    
    res.json({
      revenue: revenue || 0,
      totalOrders: orderCount,
      totalCustomers: customerCount,
      totalProducts: productCount,
      topProducts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
