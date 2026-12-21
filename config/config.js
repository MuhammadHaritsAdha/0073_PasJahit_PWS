require('dotenv').config();

const sslConfig = {
  require: true,
  rejectUnauthorized: false
};

module.exports = {
  development: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    dialectOptions: { ssl: sslConfig }
  },
  production: {
    url: process.env.DATABASE_URL,
    dialect: 'postgres',
    dialectOptions: { ssl: sslConfig }
  }
};