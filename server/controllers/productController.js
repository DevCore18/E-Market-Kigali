const Product = require('../models/Product');
const Review = require('../models/Review');
const { Op } = require('sequelize');

exports.getAllProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12, sort = 'createdAt', material, color, size, category, minPrice, maxPrice } = req.query;
    
    const where = { isActive: true };
    
    if (material) where.material = material;
    if (color) where.color = color;
    if (size) where.size = size;
    if (category) {
      where.name = { [Op.iLike]: `%${category}%` };
    }
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = minPrice;
      if (maxPrice) where.price[Op.lte] = maxPrice;
    }
    
    const offset = (page - 1) * limit;
    
    const { count, rows } = await Product.findAndCountAll({
      where,
      offset,
      limit: parseInt(limit),
      order: [[sort, 'DESC']],
      include: [{
        model: Review,
        attributes: ['rating'],
        separate: true
      }]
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

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{
        model: Review,
        order: [['createdAt', 'DESC']]
      }]
    });
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      where: { isFeatured: true, isActive: true },
      limit: 6
    });
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
