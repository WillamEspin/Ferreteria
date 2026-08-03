-- ============================================================
-- FERRETERÍA E-COMMERCE - Database Schema
-- PostgreSQL
-- ============================================================

-- Users & Authentication
CREATE TABLE users (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    password        VARCHAR(255) NOT NULL,
    phone           VARCHAR(20),
    avatar          VARCHAR(255),
    is_active       BOOLEAN DEFAULT true,
    email_verified_at TIMESTAMP,
    last_login_at   TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customers (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    password        VARCHAR(255) NOT NULL,
    phone           VARCHAR(20),
    whatsapp        VARCHAR(20),
    document_type   VARCHAR(10),
    document_number VARCHAR(50),
    address         JSONB,
    city            VARCHAR(100),
    state           VARCHAR(100),
    zipcode         VARCHAR(10),
    country         VARCHAR(100) DEFAULT 'MX',
    notes           TEXT,
    is_active       BOOLEAN DEFAULT true,
    email_verified_at TIMESTAMP,
    remember_token  VARCHAR(100),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE personal_access_tokens (
    id              BIGSERIAL PRIMARY KEY,
    tokenable_type  VARCHAR(255) NOT NULL,
    tokenable_id    BIGINT NOT NULL,
    name            VARCHAR(255) NOT NULL,
    token           VARCHAR(64) NOT NULL UNIQUE,
    abilities       TEXT,
    last_used_at    TIMESTAMP,
    expires_at      TIMESTAMP,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX pat_tokenable_idx ON personal_access_tokens(tokenable_type, tokenable_id);
