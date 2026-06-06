const { pool, bcrypt, USER_COLS } = require('../_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();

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
    console.error('register:', err.message);
    return res.status(500).json({ ok: false, error: 'Erro interno do servidor.' });
  }
};
