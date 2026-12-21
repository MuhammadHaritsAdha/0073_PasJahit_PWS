const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Order = sequelize.define('Order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: true },
  customer_id: { type: DataTypes.UUID, allowNull: false },
  model_id: { type: DataTypes.UUID, allowNull: false },
  chest: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  waist: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  hip: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  shoulder: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  length: { type: DataTypes.DECIMAL(6, 2), allowNull: true },
  price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  due_date: { type: DataTypes.DATEONLY, allowNull: true },
  status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'Proses' },
  notes: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'orders',
  underscored: true,
  timestamps: true
});

module.exports = Order;
