const { Pool } = require('pg');
const { Sequelize } = require('sequelize');

const sslConfig = {
  require: true,
  rejectUnauthorized: false
};

// Koneksi pool pg (kompatibilitas sementara untuk authController & seed.js)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: sslConfig
});

// Koneksi Sequelize ORM (untuk model di models/)
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: sslConfig
  }
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
  sequelize
};