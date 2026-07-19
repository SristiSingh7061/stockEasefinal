const path = require('path');
const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false,
  }
);

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully!');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to database:');
    console.error(error);
    throw error;
  }
};

module.exports = { sequelize, testConnection };