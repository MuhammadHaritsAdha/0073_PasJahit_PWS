const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const GarmentModel = sequelize.define('GarmentModel', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  category: { type: DataTypes.STRING(50), allowNull: false },
  base_price: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  image_url: { type: DataTypes.STRING(255), allowNull: true }
}, {
  tableName: 'garment_models',
  underscored: true,
  timestamps: true
});

module.exports = GarmentModel;
