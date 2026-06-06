// MEI Connect — cliente da API REST (substitui o localStorage anterior)
const DB = {
  _SESSION_KEY: 'meiconnect_session',
  _API: '/api',

  _getToken() {
    const raw = localStorage.getItem(this._SESSION_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw).token || null; } catch { return null; }
  },

  async _request(path, options = {}) {
    const token = this._getToken();
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(this._API + path, { ...options, headers });
    return res.json();
  },

  async register(data) {
    return this._request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async login(email, password) {
    const result = await this._request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (result.ok) {
      localStorage.setItem(this._SESSION_KEY, JSON.stringify({
        token: result.token,
        user: result.user,
      }));
    }
    return result;
  },

  logout() {
    localStorage.removeItem(this._SESSION_KEY);
  },

  // Lê o cache do usuário salvo no localStorage (síncrono)
  getCurrentUser() {
    const raw = localStorage.getItem(this._SESSION_KEY);
    if (!raw) return null;
    try { return JSON.parse(raw).user || null; } catch { return null; }
  },

  isLoggedIn() {
    return !!this._getToken();
  },
};
