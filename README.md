# MEI Connect

Plataforma web que conecta **Microempreendedores Individuais (MEI)** a clientes que precisam de serviços. O MEI publica seu perfil e serviços; o cliente encontra o profissional ideal.

> Projeto escolar desenvolvido com HTML, CSS e JavaScript puro — sem frameworks ou dependências externas.

---

## Índice

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [Como Rodar](#como-rodar)
- [Banco de Dados](#banco-de-dados)
- [Deploy](#deploy)
- [Fluxo de Uso](#fluxo-de-uso)

---

## Funcionalidades

- **Cadastro** de conta MEI (com CNPJ e categoria de serviço) ou conta Cliente
- **Login** com validação real contra o banco de dados local
- **Proteção de rotas** — o dashboard só é acessível para usuários logados
- **Logout** que encerra a sessão
- **Dashboard personalizado** com nome, tipo de conta e dados do perfil do usuário logado
- **Máscara de campos** — CNPJ, Telefone e CEP formatados automaticamente
- Landing page com hero, seção de recursos, como funciona, estatísticas e CTA

---

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Markup | HTML5 semântico |
| Estilo | CSS3 com variáveis customizadas, Flexbox e Grid |
| Script | JavaScript ES6+ (vanilla, sem frameworks) |
| Banco de dados | `localStorage` do browser |
| Fontes | Google Fonts — Poppins |

---

## Estrutura de Arquivos

```
mei connect/
│
├── index.html              # Landing page principal
├── login.html              # Página de login
├── cadastro.html           # Seleção de tipo de conta
├── cadastro-mei.html       # Formulário de cadastro MEI
├── cadastro-cliente.html   # Formulário de cadastro Cliente
├── dashboard.html          # Dashboard do usuário logado
│
├── como-funciona.html      # Página explicativa
├── recursos.html           # Recursos da plataforma
├── planos.html             # Planos e preços
├── servicos.html           # Marketplace de serviços
├── parcerias.html          # Parcerias
├── suporte.html            # Suporte e FAQ
├── fale-conosco.html       # Formulário de contato
├── privacidade.html        # Política de privacidade
├── termos.html             # Termos de uso
│
├── style.css               # Estilos globais (site público)
├── dashboard.css           # Estilos do dashboard
├── dashboard.js            # Lógica de notificações do dashboard
│
├── db.js                   # Banco de dados (localStorage)
├── auth.js                 # Proteção de rotas (requireAuth / redirectIfAuth)
│
└── imagens/                # Imagens e assets
```

---

## Como Rodar

### Opção 1 — VS Code + Live Server (recomendado)

1. Instale a extensão **Live Server** no VS Code
2. Clique com o botão direito em `index.html`
3. Selecione **"Open with Live Server"**
4. O projeto abrirá em `http://localhost:5500`

### Opção 2 — Python (sem instalar nada extra)

```bash
# Navegue até a pasta do projeto
cd "c:\Projeto\mei connect"

# Python 3
python -m http.server 8080

# Python 2
python -m SimpleHTTPServer 8080
```

Acesse: `http://localhost:8080`

### Opção 3 — Node.js

```bash
npx serve .
```

> **Atenção:** Não abra os arquivos diretamente pelo Explorer (duplo clique / `file://`). O dashboard carrega scripts externos que ficam bloqueados nesse protocolo.

---

## Banco de Dados

O projeto usa o `localStorage` do browser como banco de dados. Os dados ficam salvos localmente em duas chaves:

| Chave | Conteúdo |
|-------|----------|
| `meiconnect_users` | Array JSON com todos os usuários cadastrados |
| `meiconnect_session` | Objeto JSON com o ID do usuário logado |

### Estrutura de um usuário

```json
{
  "id": "1714320000000",
  "name": "João da Silva",
  "email": "joao@email.com",
  "password": "minhasenha",
  "type": "mei",
  "cnpj": "12.345.678/0001-99",
  "category": "Construção Civil",
  "phone": "",
  "cep": "",
  "createdAt": "2025-04-28T10:00:00.000Z"
}
```

O campo `type` pode ser `"mei"` ou `"cliente"`.

### Comandos úteis no console do browser (F12)

```javascript
// Ver todos os usuários cadastrados
JSON.parse(localStorage.getItem('meiconnect_users'))

// Ver sessão atual
JSON.parse(localStorage.getItem('meiconnect_session'))

// Apagar um usuário pelo e-mail
const users = JSON.parse(localStorage.getItem('meiconnect_users'));
localStorage.setItem('meiconnect_users', JSON.stringify(
  users.filter(u => u.email !== 'email@exemplo.com')
));

// Limpar todos os dados (reset completo)
localStorage.clear();
```

> **Observação:** cada browser tem seu próprio `localStorage`. Os dados não são compartilhados entre computadores ou pessoas diferentes.

---

## Deploy

Por ser um site estático (sem backend), o deploy é simples e gratuito em qualquer dessas plataformas:

### GitHub Pages

1. Suba o projeto para um repositório no GitHub
2. Vá em **Settings → Pages**
3. Em "Source", selecione a branch `main` e a pasta `/root`
4. Aguarde alguns minutos — o site estará em `https://seu-usuario.github.io/nome-do-repo`

### Netlify (mais fácil)

1. Acesse [netlify.com/drop](https://www.netlify.com/drop)
2. Arraste a pasta do projeto para a área indicada
3. Pronto — o site estará no ar em segundos com uma URL gerada automaticamente

### Vercel

1. Suba o projeto no GitHub
2. Acesse [vercel.com](https://vercel.com) e conecte o repositório
3. Clique em **Deploy**

---

## Fluxo de Uso

```
Landing Page (index.html)
        │
        ├─→ Cadastro (cadastro.html)
        │         ├─→ Cadastro MEI (cadastro-mei.html)  ─→ Dashboard
        │         └─→ Cadastro Cliente (cadastro-cliente.html) ─→ Dashboard
        │
        └─→ Login (login.html) ─→ Dashboard (dashboard.html)
                                        │
                                        ├─ Dashboard (stats e atividade)
                                        ├─ Meu Perfil (dados do usuário)
                                        ├─ Mensagens
                                        ├─ Agenda
                                        └─ Sair → Login
```

---

## Autores

Projeto desenvolvido como trabalho escolar.

---

*MEI Connect © 2025 — Todos os direitos reservados.*
