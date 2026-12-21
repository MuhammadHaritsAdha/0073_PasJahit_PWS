const { sequelize } = require('../config/db');
const User = require('./user');
const RefreshToken = require('./refreshToken');
const Customer = require('./customer');
const GarmentModel = require('./garmentModel');
const Order = require('./order');
const Fitting = require('./fitting');

// --- Relasi Antartabel ---
User.hasMany(RefreshToken, { foreignKey: 'user_id', onDelete: 'CASCADE' });
RefreshToken.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Order, { foreignKey: 'user_id', onDelete: 'SET NULL' });
Order.belongsTo(User, { foreignKey: 'user_id', as: 'tailor' });

Customer.hasMany(Order, { foreignKey: 'customer_id', onDelete: 'RESTRICT' });
Order.belongsTo(Customer, { foreignKey: 'customer_id', as: 'customer' });

GarmentModel.hasMany(Order, { foreignKey: 'model_id', onDelete: 'RESTRICT' });
Order.belongsTo(GarmentModel, { foreignKey: 'model_id', as: 'garmentModel' });

Order.hasMany(Fitting, { foreignKey: 'order_id', onDelete: 'CASCADE', as: 'fittings' });
Fitting.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

module.exports = {
  sequelize,
  User,
  RefreshToken,
  Customer,
  GarmentModel,
  Order,
  Fitting
};
