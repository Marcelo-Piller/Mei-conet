const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const JWT_SECRET = process.env.JWT_SECRET || 'meiconnect_secret';

app.use(cors());
app.use(express.json());

const USER_COLS = `id, name, email, type, cnpj, category, phone, cep,
                   created_at AS "createdAt"`;

// POST /api/auth/register
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, type, cnpj, category, phone, cep } = req.body;

  if (!name || !email || !password || !type) {
    return res.status(400).json({ ok: false, error: 'Campos obrigatórios ausentes.' });
  }

  try {
    const exists = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email.toLowerCase().trim()]
    );
    if (exists.rows.length > 0) {
      return res.json({ ok: false, error: 'Este e-mail já está cadastrado.' });
    }

    const hash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, type, cnpj, category, phone, cep)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING ${USER_COLS}`,
      [name.trim(), email.toLowerCase().trim(), hash, type,
       cnpj || null, category || null, phone || null, cep || null]
    );

    return res.json({ ok: true, user: rows[0] });
  } catch (err) {
    console.error('register error:', err.message);
    return res.status(500).json({ ok: false, error: 'Erro interno do servidor.' });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ ok: false, error: 'E-mail e senha são obrigatórios.' });
  }

  try {
    const { rows } = await pool.query(
      `SELECT id, name, email, password_hash, type, cnpj, category, phone, cep,
              created_at AS "createdAt"
       FROM users WHERE email = $1`,
      [email.toLowerCase().trim()]
    );

    if (rows.length === 0) {
      return res.json({ ok: false, error: 'E-mail ou senha incorretos.' });
    }

    const row = rows[0];
    const valid = await bcrypt.compare(password, row.password_hash);
    if (!valid) {
      return res.json({ ok: false, error: 'E-mail ou senha incorretos.' });
    }

    const { password_hash, ...user } = row;
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

    return res.json({ ok: true, token, user });
  } catch (err) {
    console.error('login error:', err.message);
    return res.status(500).json({ ok: false, error: 'Erro interno do servidor.' });
  }
});

// GET /api/auth/me
app.get('/api/auth/me', async (req, res) => {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Não autorizado.' });
  }

  try {
    const { userId } = jwt.verify(auth.slice(7), JWT_SECRET);
    const { rows } = await pool.query(
      `SELECT ${USER_COLS} FROM users WHERE id = $1`,
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ ok: false, error: 'Usuário não encontrado.' });
    }

    return res.json({ ok: true, user: rows[0] });
  } catch {
    return res.status(401).json({ ok: false, error: 'Token inválido.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MEI Connect backend na porta ${PORT}`));
