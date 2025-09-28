const mysql = require('mysql2/promise');

let connection;

const connectDB = async () => {
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      database: process.env.DB_NAME || 'blood_donation'
    });
    console.log('MySQL Database connected');
    return connection;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
};

const getDB = () => {
  if (!connection) {
    throw new Error('Database not initialized');
  }
  return connection;
};

module.exports = { connectDB, getDB };