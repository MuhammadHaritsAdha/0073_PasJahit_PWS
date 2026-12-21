const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Customer = sequelize.define('Customer', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  address: { type: DataTypes.STRING(255), allowNull: true }
}, {
  tableName: 'customers',
  underscored: true,
  timestamps: true
});

module.exports = Customer;
