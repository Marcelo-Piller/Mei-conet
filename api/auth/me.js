const { pool, jwt, JWT_SECRET, USER_COLS } = require('../_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).end();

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
};
