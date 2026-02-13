const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
    connectionString: isProduction ? connectionString + "?sslmode=require" : connectionString,
    ssl: isProduction ? { rejectUnauthorized: false } : false,
});

module.exports = { pool };
