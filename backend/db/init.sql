CREATE TABLE IF NOT EXISTS users (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    type        VARCHAR(50)  NOT NULL,
    cnpj        VARCHAR(20),
    category    VARCHAR(100),
    phone       VARCHAR(20),
    cep         VARCHAR(10),
    created_at  TIMESTAMPTZ  DEFAULT NOW()
);
