const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Fitting = sequelize.define('Fitting', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  order_id: { type: DataTypes.UUID, allowNull: false },
  fitting_date: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'Terjadwal' },
  notes: { type: DataTypes.TEXT, allowNull: true }
}, {
  tableName: 'fittings',
  underscored: true,
  timestamps: true
});

module.exports = Fitting;
