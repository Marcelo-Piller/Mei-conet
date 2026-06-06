const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const JWT_SECRET = process.env.JWT_SECRET || 'meiconnect_secret';

const USER_COLS = `id, name, email, type, cnpj, category, phone, cep,
                   created_at AS "createdAt"`;

module.exports = { pool, bcrypt, jwt, JWT_SECRET, USER_COLS };
