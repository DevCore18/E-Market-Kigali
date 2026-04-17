const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Promotion = sequelize.define('Promotion', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  code: {
    type: DataTypes.STRING,
    unique: true
  },
  description: DataTypes.STRING,
  discountType: {
    type: DataTypes.ENUM('percentage', 'fixed'),
    defaultValue: 'percentage'
  },
  discountValue: DataTypes.DECIMAL(10, 2),
  maxUses: DataTypes.INTEGER,
  timesUsed: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  minOrderAmount: DataTypes.DECIMAL(10, 2),
  startDate: DataTypes.DATE,
  endDate: DataTypes.DATE,
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'promotions',
  timestamps: true
});

module.exports = Promotion;
