const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { generateOrderNumber } = require('../utils/helpers');

exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod, discountCode } = req.body;
    const userId = req.user.id;
    
    // Calculate total
    let totalAmount = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) {
        return res.status(404).json({ error: `Product ${item.productId} not found` });
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Insufficient stock for ${product.name}` });
      }
      
      const itemTotal = (product.salePrice || product.price) * item.quantity;
      totalAmount += itemTotal;
      
      orderItems.push({
        productId: product.id,
        productName: product.name,
        price: product.salePrice || product.price,
        quantity: item.quantity,
        total: itemTotal
      });
    }
    
    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId,
      items: orderItems,
      totalAmount,
      paymentMethod,
      shippingAddress,
      status: 'pending',
      paymentStatus: 'pending'
    });
    
    // Update stock
    for (const item of items) {
      await Product.decrement('stock', {
        by: item.quantity,
        where: { id: item.productId }
      });
    }
    
    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findByPk(req.params.id);
    
    if (!order || order.userId !== req.user.id) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findByPk(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    await order.update({ status });
    
    res.json({
      message: 'Order updated',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
