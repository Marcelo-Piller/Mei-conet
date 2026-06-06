const { pool, bcrypt, jwt, JWT_SECRET, USER_COLS } = require('../_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();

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
    console.error('login:', err.message);
    return res.status(500).json({ ok: false, error: 'Erro interno do servidor.' });
  }
};
