const { Pool } = require('pg');
require('dotenv').config();

// The Pool is the preferred way to connect to postgres from Node.
// It manages multiple client connections for us automatically.
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Verification listener
pool.on('connect', () => {
  console.log('Connected to the PostgreSQL database successfully.');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// We export the 'query' method so we can use it in our routes
module.exports = {
  query: (text, params) => pool.query(text, params),
};
