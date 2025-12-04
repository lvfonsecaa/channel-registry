const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: process.env.POSTGRES_PORT || 5432,
  user: process.env.POSTGRES_USER || 'delta',
  password: process.env.POSTGRES_PASSWORD || 'delta1234',
  database: process.env.POSTGRES_DB || 'provesi' 
});

module.exports = { pool };
