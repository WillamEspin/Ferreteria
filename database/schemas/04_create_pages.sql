-- ============================================================
-- PAGE BUILDER: Pages and their JSON-based components
-- ============================================================

CREATE TABLE pages (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    slug            VARCHAR(255) NOT NULL UNIQUE,
    description     TEXT,
    components      JSONB DEFAULT '[]'::jsonb,
    is_home         BOOLEAN DEFAULT false,
    is_active       BOOLEAN DEFAULT true,
    is_template     BOOLEAN DEFAULT false,
    meta_title      VARCHAR(255),
    meta_description VARCHAR(500),
    meta_keywords   VARCHAR(255),
    sort_order      INTEGER DEFAULT 0,
    created_by      BIGINT REFERENCES users(id) ON DELETE SET NULL,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX pages_slug_idx ON pages(slug);
CREATE INDEX pages_active_idx ON pages(is_active) WHERE is_active = true;
CREATE INDEX pages_home_idx ON pages(is_home) WHERE is_home = true;

-- ============================================================
-- ROLES & PERMISSIONS (Spatie)
-- ============================================================

CREATE TABLE roles (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL UNIQUE,
    guard_name      VARCHAR(255) NOT NULL DEFAULT 'web',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE permissions (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL UNIQUE,
    guard_name      VARCHAR(255) NOT NULL DEFAULT 'web',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE model_has_roles (
    role_id         BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    model_type      VARCHAR(255) NOT NULL,
    model_id        BIGINT NOT NULL,
    PRIMARY KEY (role_id, model_id, model_type)
);

CREATE TABLE model_has_permissions (
    permission_id   BIGINT NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    model_type      VARCHAR(255) NOT NULL,
    model_id        BIGINT NOT NULL,
    PRIMARY KEY (permission_id, model_id, model_type)
);

CREATE TABLE role_has_permissions (
    permission_id   BIGINT NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
    role_id         BIGINT NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (permission_id, role_id)
);

-- ============================================================
-- SETTINGS & CONFIGURATION
-- ============================================================

CREATE TABLE settings (
    id              BIGSERIAL PRIMARY KEY,
    key             VARCHAR(255) NOT NULL UNIQUE,
    value           JSONB,
    type            VARCHAR(50) DEFAULT 'string',
    group_name      VARCHAR(100) DEFAULT 'general',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- ACTIVITY LOG
-- ============================================================

CREATE TABLE activity_logs (
    id              BIGSERIAL PRIMARY KEY,
    log_name        VARCHAR(255),
    description     TEXT,
    subject_type    VARCHAR(255),
    subject_id      BIGINT,
    causer_type     VARCHAR(255),
    causer_id       BIGINT,
    properties      JSONB,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX activity_logs_subject_idx ON activity_logs(subject_type, subject_id);
CREATE INDEX activity_logs_causer_idx ON activity_logs(causer_type, causer_id);
