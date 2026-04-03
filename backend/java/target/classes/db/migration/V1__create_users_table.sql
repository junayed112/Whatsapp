-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────────────────────
--  USERS
-- ─────────────────────────────────────────────────────────────
CREATE TABLE users (
    id         UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone      VARCHAR(20)  UNIQUE,
    email      VARCHAR(255) UNIQUE,
    name       VARCHAR(50),
    about      TEXT         NOT NULL DEFAULT 'Hey there! I am using WhatsApp.',
    avatar_url TEXT,
    is_online  BOOLEAN      NOT NULL DEFAULT FALSE,
    last_seen  TIMESTAMP,
    role       VARCHAR(20)  NOT NULL DEFAULT 'USER',
    is_active  BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP    NOT NULL DEFAULT NOW(),

    -- At least one of phone or email must be present
    CONSTRAINT chk_users_identifier CHECK (phone IS NOT NULL OR email IS NOT NULL)
);

CREATE INDEX idx_users_phone     ON users (phone);
CREATE INDEX idx_users_email     ON users (email);
CREATE INDEX idx_users_name      ON users (LOWER(name));
CREATE INDEX idx_users_is_active ON users (is_active);
