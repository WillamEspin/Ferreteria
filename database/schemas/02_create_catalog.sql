-- ============================================================
-- CATALOGO: Brands, Categories, Products
-- ============================================================

-- Brands
CREATE TABLE brands (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    slug            VARCHAR(255) NOT NULL UNIQUE,
    description     TEXT,
    logo            VARCHAR(255),
    website         VARCHAR(255),
    is_active       BOOLEAN DEFAULT true,
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Categories (auto-referencial para subcategorías)
CREATE TABLE categories (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    slug            VARCHAR(255) NOT NULL UNIQUE,
    description     TEXT,
    parent_id       BIGINT REFERENCES categories(id) ON DELETE SET NULL,
    icon            VARCHAR(255),
    image           VARCHAR(255),
    is_active       BOOLEAN DEFAULT true,
    show_in_menu    BOOLEAN DEFAULT true,
    meta_title      VARCHAR(255),
    meta_description VARCHAR(500),
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX categories_parent_idx ON categories(parent_id);

-- Products
CREATE TABLE products (
    id              BIGSERIAL PRIMARY KEY,
    sku             VARCHAR(50) NOT NULL UNIQUE,
    internal_code   VARCHAR(50),
    barcode         VARCHAR(50),
    name            VARCHAR(255) NOT NULL,
    slug            VARCHAR(255) NOT NULL UNIQUE,
    brand_id        BIGINT REFERENCES brands(id) ON DELETE SET NULL,
    category_id     BIGINT REFERENCES categories(id) ON DELETE SET NULL,
    description_short VARCHAR(500),
    description_long TEXT,
    specs           JSONB,
    weight          DECIMAL(10,2) DEFAULT 0,
    volume          DECIMAL(10,2) DEFAULT 0,
    color           VARCHAR(50),
    material        VARCHAR(100),
    voltage         VARCHAR(50),
    power           VARCHAR(50),
    capacity        VARCHAR(50),
    price           DECIMAL(12,2) NOT NULL DEFAULT 0,
    sale_price      DECIMAL(12,2),
    distributor_price DECIMAL(12,2),
    cost_price      DECIMAL(12,2),
    stock           INTEGER NOT NULL DEFAULT 0,
    min_stock       INTEGER DEFAULT 0,
    max_stock       INTEGER DEFAULT 0,
    is_featured     BOOLEAN DEFAULT false,
    status          VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
    warranty        VARCHAR(255),
    meta_title      VARCHAR(255),
    meta_description VARCHAR(500),
    meta_keywords   VARCHAR(255),
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX products_brand_idx ON products(brand_id);
CREATE INDEX products_category_idx ON products(category_id);
CREATE INDEX products_status_idx ON products(status);
CREATE INDEX products_featured_idx ON products(is_featured) WHERE is_featured = true;
CREATE INDEX products_price_idx ON products(price);
CREATE INDEX products_stock_idx ON products(stock);

-- Product Variants
CREATE TABLE product_variants (
    id              BIGSERIAL PRIMARY KEY,
    product_id      BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    sku             VARCHAR(50) NOT NULL,
    name            VARCHAR(255),
    price           DECIMAL(12,2),
    sale_price      DECIMAL(12,2),
    stock           INTEGER DEFAULT 0,
    weight          DECIMAL(10,2),
    color           VARCHAR(50),
    size            VARCHAR(50),
    attributes      JSONB,
    is_active       BOOLEAN DEFAULT true,
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX product_variants_product_idx ON product_variants(product_id);

-- Tags
CREATE TABLE tags (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    slug            VARCHAR(100) NOT NULL UNIQUE,
    type            VARCHAR(50) DEFAULT 'general',
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE taggables (
    tag_id          BIGINT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    taggable_type   VARCHAR(255) NOT NULL,
    taggable_id     BIGINT NOT NULL,
    PRIMARY KEY (tag_id, taggable_id, taggable_type)
);

CREATE INDEX taggables_idx ON taggables(taggable_type, taggable_id);

-- Media (polimórfico para productos, categorías, marcas, etc.)
CREATE TABLE media (
    id              BIGSERIAL PRIMARY KEY,
    mediable_type   VARCHAR(255) NOT NULL,
    mediable_id     BIGINT NOT NULL,
    collection      VARCHAR(100) DEFAULT 'default',
    filename        VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    mime_type       VARCHAR(100),
    size            BIGINT DEFAULT 0,
    disk            VARCHAR(50) DEFAULT 's3',
    path            VARCHAR(500),
    url             VARCHAR(500),
    alt             VARCHAR(255),
    sort_order      INTEGER DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX media_mediable_idx ON media(mediable_type, mediable_id);
CREATE INDEX media_collection_idx ON media(collection);
