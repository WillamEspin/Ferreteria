-- ============================================================
-- ORDERS, INVENTORY, COUPONS
-- ============================================================

-- Orders
CREATE TABLE orders (
    id              BIGSERIAL PRIMARY KEY,
    order_number    VARCHAR(50) NOT NULL UNIQUE,
    customer_id     BIGINT REFERENCES customers(id) ON DELETE SET NULL,
    user_id         BIGINT REFERENCES users(id) ON DELETE SET NULL,
    status          VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','processing','shipped','delivered','cancelled')),
    subtotal        DECIMAL(12,2) NOT NULL DEFAULT 0,
    tax             DECIMAL(12,2) DEFAULT 0,
    discount        DECIMAL(12,2) DEFAULT 0,
    shipping_cost   DECIMAL(12,2) DEFAULT 0,
    total           DECIMAL(12,2) NOT NULL DEFAULT 0,
    payment_method  VARCHAR(50),
    payment_status  VARCHAR(20) DEFAULT 'pending',
    shipping_method VARCHAR(50),
    shipping_address JSONB,
    billing_address JSONB,
    notes           TEXT,
    coupon_code     VARCHAR(50),
    invoice_number  VARCHAR(50),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX orders_customer_idx ON orders(customer_id);
CREATE INDEX orders_status_idx ON orders(status);
CREATE INDEX orders_number_idx ON orders(order_number);

-- Order Items
CREATE TABLE order_items (
    id              BIGSERIAL PRIMARY KEY,
    order_id        BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id      BIGINT REFERENCES products(id) ON DELETE SET NULL,
    product_name    VARCHAR(255) NOT NULL,
    sku             VARCHAR(50),
    quantity        INTEGER NOT NULL DEFAULT 1,
    price           DECIMAL(12,2) NOT NULL,
    total           DECIMAL(12,2) NOT NULL,
    tax             DECIMAL(12,2) DEFAULT 0,
    discount        DECIMAL(12,2) DEFAULT 0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX order_items_order_idx ON order_items(order_id);

-- Coupons
CREATE TABLE coupons (
    id              BIGSERIAL PRIMARY KEY,
    code            VARCHAR(50) NOT NULL UNIQUE,
    type            VARCHAR(20) NOT NULL CHECK (type IN ('percentage','fixed')),
    value           DECIMAL(12,2) NOT NULL,
    min_order_amount DECIMAL(12,2),
    max_discount    DECIMAL(12,2),
    usage_limit     INTEGER,
    used_count      INTEGER DEFAULT 0,
    customer_usage_limit INTEGER DEFAULT 1,
    starts_at       TIMESTAMP,
    expires_at      TIMESTAMP,
    is_active       BOOLEAN DEFAULT true,
    description     TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wishlist
CREATE TABLE wishlists (
    customer_id     BIGINT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    product_id      BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (customer_id, product_id)
);
