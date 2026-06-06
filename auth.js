// MEI Connect — Utilitários de autenticação

// Redireciona para login se não houver sessão ativa.
// Chame no topo das páginas protegidas (dashboard, perfil, etc.)
function requireAuth() {
  if (!DB.isLoggedIn()) {
    window.location.replace('login.html');
    return false;
  }
  return true;
}

// Redireciona para a área correta se o usuário já estiver logado.
// MEI → dashboard.html | Cliente → mercado.html
// Chame nas páginas de login e cadastro.
function redirectIfAuth() {
  const user = DB.getCurrentUser();
  if (user) {
    window.location.replace(user.type === 'cliente' ? 'mercado.html' : 'dashboard.html');
  }
}
