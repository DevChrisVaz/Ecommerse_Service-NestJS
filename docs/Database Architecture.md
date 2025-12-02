# Database Architecture Document - Ecommerce Microservice

## Document Information
- **Version**: 1.0
- **Date**: November 17, 2025
- **Classification**: TECHNICAL - CONFIDENTIAL
- **Author**: Enterprise Data Architect
- **Status**: Final

---

## Executive Summary

This document presents a comprehensive database architecture for a generic ecommerce microservice platform designed to support multiple business models (B2C, B2B, marketplace, digital products, services, and subscriptions). The architecture prioritizes data integrity, security, scalability, and performance while maintaining compliance with PCI DSS, GDPR, and CCPA regulations.

### Key Architectural Decisions

1. **Polyglot Persistence Strategy**: Primary PostgreSQL for transactional data with Redis for caching and session management
2. **Database per Microservice**: Dedicated database instance for ecommerce service with clear boundaries
3. **Event Sourcing for Audit**: Immutable audit log with event sourcing for compliance and debugging
4. **Read/Write Separation**: Read replicas for reporting and analytics workloads
5. **Field-Level Encryption**: AES-256-GCM for PII and sensitive business data
6. **CQRS Pattern**: Command and Query separation for complex operations

### Architecture Highlights

- **ACID Compliance**: Full transactional integrity for orders, payments, and inventory
- **Multi-Tenant Isolation**: Row-level security for B2B customer separation
- **Performance Optimization**: Strategic indexing, partitioning, and caching
- **Security by Design**: Encryption at rest, field-level encryption for PII
- **Scalability**: Horizontal scaling through sharding and read replicas
- **Audit Trail**: Complete audit logging for compliance and forensics

---

## 1. Database Technology Stack

### 1.1 Primary Database: PostgreSQL 15+

**Justification:**
- **ACID Compliance**: Critical for financial transactions and inventory management
- **JSON Support**: Flexible schema for product variations and metadata
- **Row-Level Security**: Native support for multi-tenant isolation
- **Performance**: Advanced indexing (B-tree, GIN, GIST) and parallel queries
- **Extensions**: pgcrypto for encryption, pg_partman for partitioning
- **Replication**: Built-in streaming replication for HA and read scaling
- **Compliance**: Audit logging, encryption, and security features

**Configuration:**
```sql
-- Core PostgreSQL Configuration
max_connections = 500
shared_buffers = 8GB
effective_cache_size = 24GB
maintenance_work_mem = 2GB
checkpoint_completion_target = 0.9
wal_buffers = 16MB
default_statistics_target = 100
random_page_cost = 1.1
effective_io_concurrency = 200
work_mem = 10MB
min_wal_size = 1GB
max_wal_size = 4GB
```

### 1.2 Cache Layer: Redis 7+

**Use Cases:**
- Session storage (shopping carts)
- Product catalog caching
- Price calculation cache
- Inventory reservation temporary storage
- Rate limiting counters
- Distributed locks for concurrency control

**Configuration:**
```conf
maxmemory 4gb
maxmemory-policy allkeys-lru
timeout 300
tcp-keepalive 60
```

### 1.3 Event Store: Apache Kafka

**Use Cases:**
- Event sourcing for audit trail
- Order state changes
- Inventory updates
- Price change events
- Integration with other microservices

### 1.4 Search Engine: Elasticsearch (Optional)

**Use Cases:**
- Product search and filtering
- Full-text search on descriptions
- Faceted navigation
- Analytics and reporting

---

## 2. Data Model Architecture

### 2.1 Schema Design Strategy

The database is organized into logical schemas for separation of concerns:

```sql
-- Schema Organization
CREATE SCHEMA IF NOT EXISTS ecommerce;      -- Core business entities
CREATE SCHEMA IF NOT EXISTS audit;          -- Audit and compliance data
CREATE SCHEMA IF NOT EXISTS analytics;      -- Denormalized reporting views
CREATE SCHEMA IF NOT EXISTS staging;        -- ETL and migration staging
```

### 2.2 Core Entity Relationships

```mermaid
erDiagram
    CUSTOMERS ||--o{ ADDRESSES : has
    CUSTOMERS ||--o{ PAYMENT_METHODS : has
    CUSTOMERS ||--o{ CARTS : has
    CUSTOMERS ||--o{ ORDERS : places
    CUSTOMERS ||--o{ CUSTOMER_SEGMENTS : belongs_to
    CUSTOMERS ||--o{ WISHLISTS : has

    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--o{ PRODUCT_CATEGORIES : belongs_to
    PRODUCTS ||--o{ PRODUCT_PRICES : has
    PRODUCTS ||--o{ INVENTORY : tracks
    PRODUCTS ||--o{ PRODUCT_REVIEWS : has

    CARTS ||--o{ CART_ITEMS : contains
    CART_ITEMS }o--|| PRODUCT_VARIANTS : references

    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ ORDER_STATUS_HISTORY : has
    ORDERS ||--o{ PAYMENTS : has
    ORDERS ||--o{ SHIPMENTS : has
    ORDER_ITEMS }o--|| PRODUCT_VARIANTS : references

    PROMOTIONS ||--o{ PROMOTION_RULES : has
    PROMOTIONS ||--o{ PROMOTION_USAGE : tracks

    SUBSCRIPTIONS ||--o{ SUBSCRIPTION_ITEMS : contains
    SUBSCRIPTIONS ||--o{ RECURRING_ORDERS : generates
```

---

## 3. Detailed Schema Design

### 3.1 Customer Domain

#### 3.1.1 customers
```sql
CREATE TABLE ecommerce.customers (
    customer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_number VARCHAR(50) UNIQUE NOT NULL,
    customer_type VARCHAR(20) NOT NULL CHECK (customer_type IN ('B2C', 'B2B', 'GUEST')),
    email VARCHAR(255) NOT NULL,
    email_encrypted BYTEA NOT NULL, -- AES-256 encrypted
    email_hash VARCHAR(64) NOT NULL, -- For unique constraint and lookups
    phone_encrypted BYTEA,
    phone_hash VARCHAR(64),
    first_name_encrypted BYTEA,
    last_name_encrypted BYTEA,
    company_name VARCHAR(255),
    tax_id_encrypted BYTEA,
    customer_status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    segment_id UUID,
    loyalty_tier VARCHAR(20),
    parent_customer_id UUID REFERENCES ecommerce.customers(customer_id),
    credit_limit DECIMAL(15,2),
    payment_terms VARCHAR(50),
    metadata JSONB DEFAULT '{}',
    gdpr_consent BOOLEAN DEFAULT FALSE,
    gdpr_consent_date TIMESTAMPTZ,
    ccpa_opt_out BOOLEAN DEFAULT FALSE,
    marketing_consent BOOLEAN DEFAULT FALSE,
    data_retention_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL,
    updated_by VARCHAR(255) NOT NULL,
    version INT NOT NULL DEFAULT 1,
    CONSTRAINT uk_email_hash UNIQUE (email_hash),
    CONSTRAINT uk_phone_hash UNIQUE (phone_hash) WHERE phone_hash IS NOT NULL,
    CONSTRAINT chk_b2b_requirements CHECK (
        (customer_type = 'B2B' AND company_name IS NOT NULL) OR
        customer_type != 'B2B'
    )
);

-- Indexes
CREATE INDEX idx_customers_type ON ecommerce.customers(customer_type);
CREATE INDEX idx_customers_status ON ecommerce.customers(customer_status);
CREATE INDEX idx_customers_parent ON ecommerce.customers(parent_customer_id);
CREATE INDEX idx_customers_segment ON ecommerce.customers(segment_id);
CREATE INDEX idx_customers_created ON ecommerce.customers(created_at);
CREATE INDEX idx_customers_metadata ON ecommerce.customers USING GIN (metadata);

-- Row Level Security
ALTER TABLE ecommerce.customers ENABLE ROW LEVEL SECURITY;

-- Audit trigger
CREATE TRIGGER audit_customers
    AFTER INSERT OR UPDATE OR DELETE ON ecommerce.customers
    FOR EACH ROW EXECUTE FUNCTION audit.log_changes();
```

#### 3.1.2 addresses
```sql
CREATE TABLE ecommerce.addresses (
    address_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    address_type VARCHAR(20) NOT NULL CHECK (address_type IN ('BILLING', 'SHIPPING', 'BOTH')),
    is_default BOOLEAN DEFAULT FALSE,
    address_line1_encrypted BYTEA NOT NULL,
    address_line2_encrypted BYTEA,
    city_encrypted BYTEA NOT NULL,
    state_province VARCHAR(100),
    postal_code_encrypted BYTEA,
    country_code CHAR(2) NOT NULL,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    validated BOOLEAN DEFAULT FALSE,
    validation_date TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_customer_default_address UNIQUE (customer_id, address_type, is_default) WHERE is_default = TRUE
);

-- Indexes
CREATE INDEX idx_addresses_customer ON ecommerce.addresses(customer_id);
CREATE INDEX idx_addresses_type ON ecommerce.addresses(address_type);
CREATE INDEX idx_addresses_country ON ecommerce.addresses(country_code);
```

#### 3.1.3 payment_methods
```sql
CREATE TABLE ecommerce.payment_methods (
    payment_method_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    payment_type VARCHAR(30) NOT NULL CHECK (payment_type IN ('CARD', 'BANK_ACCOUNT', 'DIGITAL_WALLET', 'NET_TERMS')),
    is_default BOOLEAN DEFAULT FALSE,
    token_encrypted BYTEA NOT NULL, -- Payment gateway token
    last_four VARCHAR(4),
    card_brand VARCHAR(20),
    expiry_month SMALLINT CHECK (expiry_month BETWEEN 1 AND 12),
    expiry_year SMALLINT CHECK (expiry_year >= EXTRACT(YEAR FROM NOW())),
    billing_address_id UUID REFERENCES ecommerce.addresses(address_id),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_customer_default_payment UNIQUE (customer_id, is_default) WHERE is_default = TRUE
);

-- Indexes
CREATE INDEX idx_payment_methods_customer ON ecommerce.payment_methods(customer_id);
CREATE INDEX idx_payment_methods_type ON ecommerce.payment_methods(payment_type);
```

### 3.2 Product Domain

#### 3.2.1 products
```sql
CREATE TABLE ecommerce.products (
    product_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(100) UNIQUE NOT NULL,
    product_type VARCHAR(30) NOT NULL CHECK (product_type IN ('PHYSICAL', 'DIGITAL', 'SERVICE', 'BUNDLE', 'SUBSCRIPTION')),
    name VARCHAR(500) NOT NULL,
    slug VARCHAR(500) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(1000),
    status VARCHAR(20) NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'ACTIVE', 'INACTIVE', 'DISCONTINUED')),
    visibility VARCHAR(20) NOT NULL DEFAULT 'PUBLIC' CHECK (visibility IN ('PUBLIC', 'PRIVATE', 'B2B_ONLY')),
    brand VARCHAR(255),
    manufacturer VARCHAR(255),
    weight_value DECIMAL(10,3),
    weight_unit VARCHAR(10),
    dimensions JSONB,
    requires_shipping BOOLEAN DEFAULT TRUE,
    is_digital BOOLEAN DEFAULT FALSE,
    is_downloadable BOOLEAN DEFAULT FALSE,
    download_limit INT,
    download_expiry_days INT,
    is_virtual BOOLEAN DEFAULT FALSE,
    tax_class VARCHAR(50),
    metadata JSONB DEFAULT '{}',
    search_vector tsvector,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL,
    updated_by VARCHAR(255) NOT NULL,
    version INT NOT NULL DEFAULT 1
);

-- Indexes
CREATE INDEX idx_products_sku ON ecommerce.products(sku);
CREATE INDEX idx_products_slug ON ecommerce.products(slug);
CREATE INDEX idx_products_type ON ecommerce.products(product_type);
CREATE INDEX idx_products_status ON ecommerce.products(status);
CREATE INDEX idx_products_visibility ON ecommerce.products(visibility);
CREATE INDEX idx_products_brand ON ecommerce.products(brand);
CREATE INDEX idx_products_search ON ecommerce.products USING GIN (search_vector);
CREATE INDEX idx_products_metadata ON ecommerce.products USING GIN (metadata);

-- Full text search trigger
CREATE TRIGGER update_products_search
    BEFORE INSERT OR UPDATE ON ecommerce.products
    FOR EACH ROW EXECUTE FUNCTION
    tsvector_update_trigger(search_vector, 'pg_catalog.english', name, description, brand);
```

#### 3.2.2 product_variants
```sql
CREATE TABLE ecommerce.product_variants (
    variant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES ecommerce.products(product_id),
    variant_sku VARCHAR(100) UNIQUE NOT NULL,
    variant_name VARCHAR(500) NOT NULL,
    attributes JSONB NOT NULL DEFAULT '{}', -- {color: "red", size: "L"}
    barcode VARCHAR(100),
    gtin VARCHAR(14),
    mpn VARCHAR(100),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    weight_override DECIMAL(10,3),
    dimensions_override JSONB,
    image_urls TEXT[],
    sort_order INT DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INT NOT NULL DEFAULT 1
);

-- Indexes
CREATE INDEX idx_variants_product ON ecommerce.product_variants(product_id);
CREATE INDEX idx_variants_sku ON ecommerce.product_variants(variant_sku);
CREATE INDEX idx_variants_attributes ON ecommerce.product_variants USING GIN (attributes);
CREATE INDEX idx_variants_status ON ecommerce.product_variants(status);
```

#### 3.2.3 product_prices
```sql
CREATE TABLE ecommerce.product_prices (
    price_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    variant_id UUID NOT NULL REFERENCES ecommerce.product_variants(variant_id),
    price_type VARCHAR(30) NOT NULL CHECK (price_type IN ('REGULAR', 'SALE', 'TIER', 'CONTRACT', 'SUBSCRIPTION')),
    currency_code CHAR(3) NOT NULL,
    amount DECIMAL(15,4) NOT NULL CHECK (amount >= 0),
    compare_at_amount DECIMAL(15,4),
    min_quantity INT DEFAULT 1,
    max_quantity INT,
    customer_segment_id UUID,
    customer_id UUID REFERENCES ecommerce.customers(customer_id),
    valid_from TIMESTAMPTZ,
    valid_to TIMESTAMPTZ,
    priority INT DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL,
    version INT NOT NULL DEFAULT 1,
    CONSTRAINT chk_quantity_range CHECK (
        (max_quantity IS NULL OR max_quantity >= min_quantity)
    ),
    CONSTRAINT chk_valid_dates CHECK (
        (valid_to IS NULL OR valid_to > valid_from)
    )
);

-- Indexes
CREATE INDEX idx_prices_variant ON ecommerce.product_prices(variant_id);
CREATE INDEX idx_prices_type ON ecommerce.product_prices(price_type);
CREATE INDEX idx_prices_currency ON ecommerce.product_prices(currency_code);
CREATE INDEX idx_prices_customer ON ecommerce.product_prices(customer_id) WHERE customer_id IS NOT NULL;
CREATE INDEX idx_prices_segment ON ecommerce.product_prices(customer_segment_id) WHERE customer_segment_id IS NOT NULL;
CREATE INDEX idx_prices_validity ON ecommerce.product_prices(valid_from, valid_to);
CREATE INDEX idx_prices_priority ON ecommerce.product_prices(priority DESC);

-- Audit trigger
CREATE TRIGGER audit_product_prices
    AFTER INSERT OR UPDATE OR DELETE ON ecommerce.product_prices
    FOR EACH ROW EXECUTE FUNCTION audit.log_price_changes();
```

#### 3.2.4 categories
```sql
CREATE TABLE ecommerce.categories (
    category_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parent_category_id UUID REFERENCES ecommerce.categories(category_id),
    category_path TEXT NOT NULL, -- /electronics/computers/laptops
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_category_slug UNIQUE (slug, parent_category_id)
);

-- Indexes
CREATE INDEX idx_categories_parent ON ecommerce.categories(parent_category_id);
CREATE INDEX idx_categories_path ON ecommerce.categories(category_path);
CREATE INDEX idx_categories_slug ON ecommerce.categories(slug);
CREATE INDEX idx_categories_active ON ecommerce.categories(is_active);

-- Materialized path for efficient hierarchy queries
CREATE INDEX idx_categories_path_gist ON ecommerce.categories USING GIST (category_path gist_trgm_ops);
```

#### 3.2.5 product_categories
```sql
CREATE TABLE ecommerce.product_categories (
    product_id UUID NOT NULL REFERENCES ecommerce.products(product_id),
    category_id UUID NOT NULL REFERENCES ecommerce.categories(category_id),
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (product_id, category_id)
);

-- Indexes
CREATE INDEX idx_product_categories_product ON ecommerce.product_categories(product_id);
CREATE INDEX idx_product_categories_category ON ecommerce.product_categories(category_id);
```

### 3.3 Inventory Domain

#### 3.3.1 inventory
```sql
CREATE TABLE ecommerce.inventory (
    inventory_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    variant_id UUID NOT NULL REFERENCES ecommerce.product_variants(variant_id),
    location_id UUID NOT NULL,
    quantity_on_hand INT NOT NULL DEFAULT 0,
    quantity_reserved INT NOT NULL DEFAULT 0,
    quantity_available INT GENERATED ALWAYS AS (quantity_on_hand - quantity_reserved) STORED,
    reorder_point INT,
    reorder_quantity INT,
    max_stock_level INT,
    backorder_enabled BOOLEAN DEFAULT FALSE,
    preorder_enabled BOOLEAN DEFAULT FALSE,
    expected_delivery_date DATE,
    last_restock_date TIMESTAMPTZ,
    last_count_date TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INT NOT NULL DEFAULT 1,
    CONSTRAINT uk_variant_location UNIQUE (variant_id, location_id),
    CONSTRAINT chk_quantities CHECK (
        quantity_on_hand >= 0 AND
        quantity_reserved >= 0 AND
        quantity_reserved <= quantity_on_hand
    )
);

-- Indexes
CREATE INDEX idx_inventory_variant ON ecommerce.inventory(variant_id);
CREATE INDEX idx_inventory_location ON ecommerce.inventory(location_id);
CREATE INDEX idx_inventory_available ON ecommerce.inventory(quantity_available);
CREATE INDEX idx_inventory_reorder ON ecommerce.inventory(variant_id)
    WHERE quantity_available <= reorder_point;

-- Prevent overselling with row-level lock
CREATE OR REPLACE FUNCTION ecommerce.reserve_inventory(
    p_variant_id UUID,
    p_location_id UUID,
    p_quantity INT
) RETURNS BOOLEAN AS $$
DECLARE
    v_available INT;
BEGIN
    -- Lock the row for update
    SELECT quantity_available INTO v_available
    FROM ecommerce.inventory
    WHERE variant_id = p_variant_id
    AND location_id = p_location_id
    FOR UPDATE NOWAIT;

    IF v_available >= p_quantity THEN
        UPDATE ecommerce.inventory
        SET quantity_reserved = quantity_reserved + p_quantity,
            version = version + 1
        WHERE variant_id = p_variant_id
        AND location_id = p_location_id;
        RETURN TRUE;
    END IF;

    RETURN FALSE;
END;
$$ LANGUAGE plpgsql;
```

#### 3.3.2 inventory_reservations
```sql
CREATE TABLE ecommerce.inventory_reservations (
    reservation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    variant_id UUID NOT NULL,
    location_id UUID NOT NULL,
    order_id UUID,
    cart_id UUID,
    quantity INT NOT NULL CHECK (quantity > 0),
    reservation_type VARCHAR(20) NOT NULL CHECK (reservation_type IN ('CART', 'ORDER', 'MANUAL')),
    expires_at TIMESTAMPTZ NOT NULL,
    released_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    FOREIGN KEY (variant_id, location_id) REFERENCES ecommerce.inventory(variant_id, location_id)
);

-- Indexes
CREATE INDEX idx_reservations_variant ON ecommerce.inventory_reservations(variant_id);
CREATE INDEX idx_reservations_order ON ecommerce.inventory_reservations(order_id) WHERE order_id IS NOT NULL;
CREATE INDEX idx_reservations_cart ON ecommerce.inventory_reservations(cart_id) WHERE cart_id IS NOT NULL;
CREATE INDEX idx_reservations_expires ON ecommerce.inventory_reservations(expires_at) WHERE released_at IS NULL;
```

### 3.4 Cart Domain

#### 3.4.1 carts
```sql
CREATE TABLE ecommerce.carts (
    cart_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_token VARCHAR(255) UNIQUE NOT NULL,
    customer_id UUID REFERENCES ecommerce.customers(customer_id),
    session_id VARCHAR(255),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'ABANDONED', 'CONVERTED', 'EXPIRED', 'SAVED')),
    currency_code CHAR(3) NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL DEFAULT 0,
    tax_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    shipping_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    discount_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    total DECIMAL(15,2) NOT NULL DEFAULT 0,
    item_count INT NOT NULL DEFAULT 0,
    notes TEXT,
    metadata JSONB DEFAULT '{}',
    expires_at TIMESTAMPTZ,
    abandoned_at TIMESTAMPTZ,
    converted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INT NOT NULL DEFAULT 1
);

-- Indexes
CREATE INDEX idx_carts_token ON ecommerce.carts(cart_token);
CREATE INDEX idx_carts_customer ON ecommerce.carts(customer_id) WHERE customer_id IS NOT NULL;
CREATE INDEX idx_carts_session ON ecommerce.carts(session_id) WHERE session_id IS NOT NULL;
CREATE INDEX idx_carts_status ON ecommerce.carts(status);
CREATE INDEX idx_carts_expires ON ecommerce.carts(expires_at) WHERE status = 'ACTIVE';
CREATE INDEX idx_carts_abandoned ON ecommerce.carts(abandoned_at) WHERE status = 'ABANDONED';
```

#### 3.4.2 cart_items
```sql
CREATE TABLE ecommerce.cart_items (
    cart_item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_id UUID NOT NULL REFERENCES ecommerce.carts(cart_id) ON DELETE CASCADE,
    variant_id UUID NOT NULL REFERENCES ecommerce.product_variants(variant_id),
    quantity INT NOT NULL CHECK (quantity > 0),
    price_amount DECIMAL(15,4) NOT NULL,
    discount_amount DECIMAL(15,4) DEFAULT 0,
    tax_amount DECIMAL(15,4) DEFAULT 0,
    total_amount DECIMAL(15,4) NOT NULL,
    metadata JSONB DEFAULT '{}',
    added_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_cart_variant UNIQUE (cart_id, variant_id)
);

-- Indexes
CREATE INDEX idx_cart_items_cart ON ecommerce.cart_items(cart_id);
CREATE INDEX idx_cart_items_variant ON ecommerce.cart_items(variant_id);

-- Trigger to update cart totals
CREATE OR REPLACE FUNCTION ecommerce.update_cart_totals()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE ecommerce.carts
    SET subtotal = (
            SELECT COALESCE(SUM(total_amount), 0)
            FROM ecommerce.cart_items
            WHERE cart_id = COALESCE(NEW.cart_id, OLD.cart_id)
        ),
        item_count = (
            SELECT COALESCE(SUM(quantity), 0)
            FROM ecommerce.cart_items
            WHERE cart_id = COALESCE(NEW.cart_id, OLD.cart_id)
        ),
        total = subtotal + tax_amount + shipping_amount - discount_amount,
        updated_at = NOW(),
        version = version + 1
    WHERE cart_id = COALESCE(NEW.cart_id, OLD.cart_id);
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_cart_totals
    AFTER INSERT OR UPDATE OR DELETE ON ecommerce.cart_items
    FOR EACH ROW EXECUTE FUNCTION ecommerce.update_cart_totals();
```

### 3.5 Order Domain

#### 3.5.1 orders
```sql
CREATE TABLE ecommerce.orders (
    order_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    order_type VARCHAR(30) NOT NULL CHECK (order_type IN ('STANDARD', 'SUBSCRIPTION', 'PREORDER', 'BACKORDER')),
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    financial_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    fulfillment_status VARCHAR(30) NOT NULL DEFAULT 'UNFULFILLED',
    currency_code CHAR(3) NOT NULL,
    subtotal DECIMAL(15,2) NOT NULL,
    tax_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    shipping_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    discount_amount DECIMAL(15,2) NOT NULL DEFAULT 0,
    total DECIMAL(15,2) NOT NULL,
    billing_address_id UUID REFERENCES ecommerce.addresses(address_id),
    shipping_address_id UUID REFERENCES ecommerce.addresses(address_id),
    customer_notes TEXT,
    internal_notes TEXT,
    tags TEXT[],
    source VARCHAR(50),
    ip_address INET,
    user_agent TEXT,
    metadata JSONB DEFAULT '{}',
    placed_at TIMESTAMPTZ,
    confirmed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancelled_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL,
    version INT NOT NULL DEFAULT 1,
    CONSTRAINT chk_order_totals CHECK (
        total = subtotal + tax_amount + shipping_amount - discount_amount
    )
);

-- Indexes
CREATE INDEX idx_orders_number ON ecommerce.orders(order_number);
CREATE INDEX idx_orders_customer ON ecommerce.orders(customer_id);
CREATE INDEX idx_orders_status ON ecommerce.orders(status);
CREATE INDEX idx_orders_financial ON ecommerce.orders(financial_status);
CREATE INDEX idx_orders_fulfillment ON ecommerce.orders(fulfillment_status);
CREATE INDEX idx_orders_placed ON ecommerce.orders(placed_at DESC);
CREATE INDEX idx_orders_created ON ecommerce.orders(created_at DESC);
CREATE INDEX idx_orders_tags ON ecommerce.orders USING GIN (tags);

-- Partitioning by month for large-scale operations
CREATE TABLE ecommerce.orders_2025_01 PARTITION OF ecommerce.orders
    FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');
```

#### 3.5.2 order_items
```sql
CREATE TABLE ecommerce.order_items (
    order_item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES ecommerce.orders(order_id),
    variant_id UUID NOT NULL REFERENCES ecommerce.product_variants(variant_id),
    product_name VARCHAR(500) NOT NULL, -- Denormalized for history
    variant_name VARCHAR(500) NOT NULL, -- Denormalized for history
    sku VARCHAR(100) NOT NULL, -- Denormalized for history
    quantity INT NOT NULL CHECK (quantity > 0),
    price_amount DECIMAL(15,4) NOT NULL,
    discount_amount DECIMAL(15,4) DEFAULT 0,
    tax_amount DECIMAL(15,4) DEFAULT 0,
    total_amount DECIMAL(15,4) NOT NULL,
    fulfillment_status VARCHAR(30) NOT NULL DEFAULT 'UNFULFILLED',
    fulfilled_quantity INT DEFAULT 0,
    returned_quantity INT DEFAULT 0,
    refunded_quantity INT DEFAULT 0,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_order_items_order ON ecommerce.order_items(order_id);
CREATE INDEX idx_order_items_variant ON ecommerce.order_items(variant_id);
CREATE INDEX idx_order_items_fulfillment ON ecommerce.order_items(fulfillment_status);
```

#### 3.5.3 order_status_history
```sql
CREATE TABLE ecommerce.order_status_history (
    history_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES ecommerce.orders(order_id),
    from_status VARCHAR(30),
    to_status VARCHAR(30) NOT NULL,
    status_type VARCHAR(30) NOT NULL CHECK (status_type IN ('ORDER', 'FINANCIAL', 'FULFILLMENT')),
    reason TEXT,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL
);

-- Indexes
CREATE INDEX idx_status_history_order ON ecommerce.order_status_history(order_id);
CREATE INDEX idx_status_history_created ON ecommerce.order_status_history(created_at DESC);
```

### 3.6 Payment Domain

#### 3.6.1 payments
```sql
CREATE TABLE ecommerce.payments (
    payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES ecommerce.orders(order_id),
    payment_method_id UUID REFERENCES ecommerce.payment_methods(payment_method_id),
    transaction_id VARCHAR(255) UNIQUE, -- External payment gateway ID
    payment_type VARCHAR(30) NOT NULL CHECK (payment_type IN ('CHARGE', 'REFUND', 'PARTIAL_REFUND', 'AUTHORIZATION')),
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    amount DECIMAL(15,2) NOT NULL,
    currency_code CHAR(3) NOT NULL,
    gateway_provider VARCHAR(50),
    gateway_response JSONB, -- Encrypted
    failure_reason TEXT,
    metadata JSONB DEFAULT '{}',
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL
);

-- Indexes
CREATE INDEX idx_payments_order ON ecommerce.payments(order_id);
CREATE INDEX idx_payments_transaction ON ecommerce.payments(transaction_id);
CREATE INDEX idx_payments_status ON ecommerce.payments(status);
CREATE INDEX idx_payments_type ON ecommerce.payments(payment_type);
CREATE INDEX idx_payments_processed ON ecommerce.payments(processed_at DESC);
```

### 3.7 Promotion Domain

#### 3.7.1 promotions
```sql
CREATE TABLE ecommerce.promotions (
    promotion_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    promotion_type VARCHAR(30) NOT NULL CHECK (promotion_type IN ('PERCENTAGE', 'FIXED_AMOUNT', 'BOGO', 'BUNDLE', 'FREE_SHIPPING')),
    discount_value DECIMAL(15,4),
    priority INT DEFAULT 0,
    stackable BOOLEAN DEFAULT FALSE,
    usage_limit INT,
    usage_count INT DEFAULT 0,
    usage_limit_per_customer INT,
    minimum_amount DECIMAL(15,2),
    valid_from TIMESTAMPTZ NOT NULL,
    valid_to TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    rules JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL,
    version INT NOT NULL DEFAULT 1,
    CONSTRAINT chk_promotion_dates CHECK (valid_to > valid_from)
);

-- Indexes
CREATE INDEX idx_promotions_code ON ecommerce.promotions(code);
CREATE INDEX idx_promotions_type ON ecommerce.promotions(promotion_type);
CREATE INDEX idx_promotions_status ON ecommerce.promotions(status);
CREATE INDEX idx_promotions_validity ON ecommerce.promotions(valid_from, valid_to);
CREATE INDEX idx_promotions_priority ON ecommerce.promotions(priority DESC);
```

#### 3.7.2 promotion_usage
```sql
CREATE TABLE ecommerce.promotion_usage (
    usage_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    promotion_id UUID NOT NULL REFERENCES ecommerce.promotions(promotion_id),
    order_id UUID NOT NULL REFERENCES ecommerce.orders(order_id),
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    discount_amount DECIMAL(15,2) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uk_promotion_order UNIQUE (promotion_id, order_id)
);

-- Indexes
CREATE INDEX idx_promotion_usage_promotion ON ecommerce.promotion_usage(promotion_id);
CREATE INDEX idx_promotion_usage_order ON ecommerce.promotion_usage(order_id);
CREATE INDEX idx_promotion_usage_customer ON ecommerce.promotion_usage(customer_id);
```

### 3.8 Subscription Domain

#### 3.8.1 subscriptions
```sql
CREATE TABLE ecommerce.subscriptions (
    subscription_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'PAUSED', 'CANCELLED', 'EXPIRED', 'TRIALING')),
    billing_cycle VARCHAR(20) NOT NULL CHECK (billing_cycle IN ('DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY')),
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    next_billing_date TIMESTAMPTZ,
    trial_start TIMESTAMPTZ,
    trial_end TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    cancel_reason TEXT,
    pause_start TIMESTAMPTZ,
    pause_end TIMESTAMPTZ,
    payment_method_id UUID REFERENCES ecommerce.payment_methods(payment_method_id),
    billing_address_id UUID REFERENCES ecommerce.addresses(address_id),
    shipping_address_id UUID REFERENCES ecommerce.addresses(address_id),
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    version INT NOT NULL DEFAULT 1
);

-- Indexes
CREATE INDEX idx_subscriptions_customer ON ecommerce.subscriptions(customer_id);
CREATE INDEX idx_subscriptions_status ON ecommerce.subscriptions(status);
CREATE INDEX idx_subscriptions_next_billing ON ecommerce.subscriptions(next_billing_date)
    WHERE status = 'ACTIVE';
```

#### 3.8.2 subscription_items
```sql
CREATE TABLE ecommerce.subscription_items (
    subscription_item_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID NOT NULL REFERENCES ecommerce.subscriptions(subscription_id),
    variant_id UUID NOT NULL REFERENCES ecommerce.product_variants(variant_id),
    quantity INT NOT NULL CHECK (quantity > 0),
    price_amount DECIMAL(15,4) NOT NULL,
    discount_amount DECIMAL(15,4) DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_subscription_items_subscription ON ecommerce.subscription_items(subscription_id);
CREATE INDEX idx_subscription_items_variant ON ecommerce.subscription_items(variant_id);
```

### 3.9 Audit Domain

#### 3.9.1 audit_log
```sql
CREATE TABLE audit.audit_log (
    audit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    table_name VARCHAR(100) NOT NULL,
    record_id UUID NOT NULL,
    action VARCHAR(20) NOT NULL CHECK (action IN ('INSERT', 'UPDATE', 'DELETE')),
    old_data JSONB,
    new_data JSONB,
    changed_fields TEXT[],
    user_id VARCHAR(255),
    session_id VARCHAR(255),
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
) PARTITION BY RANGE (created_at);

-- Partitioning by month
CREATE TABLE audit.audit_log_2025_01 PARTITION OF audit.audit_log
    FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');

-- Indexes
CREATE INDEX idx_audit_log_table ON audit.audit_log(table_name);
CREATE INDEX idx_audit_log_record ON audit.audit_log(record_id);
CREATE INDEX idx_audit_log_action ON audit.audit_log(action);
CREATE INDEX idx_audit_log_user ON audit.audit_log(user_id);
CREATE INDEX idx_audit_log_created ON audit.audit_log(created_at DESC);

-- Make audit log immutable
CREATE RULE audit_log_no_update AS ON UPDATE TO audit.audit_log DO INSTEAD NOTHING;
CREATE RULE audit_log_no_delete AS ON DELETE TO audit.audit_log DO INSTEAD NOTHING;
```

#### 3.9.2 price_change_log
```sql
CREATE TABLE audit.price_change_log (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    variant_id UUID NOT NULL,
    price_type VARCHAR(30) NOT NULL,
    old_amount DECIMAL(15,4),
    new_amount DECIMAL(15,4),
    change_percentage DECIMAL(5,2),
    reason TEXT,
    approved_by VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL
);

-- Indexes
CREATE INDEX idx_price_change_variant ON audit.price_change_log(variant_id);
CREATE INDEX idx_price_change_created ON audit.price_change_log(created_at DESC);
```

#### 3.9.3 security_events
```sql
CREATE TABLE audit.security_events (
    event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type VARCHAR(50) NOT NULL,
    severity VARCHAR(20) NOT NULL CHECK (severity IN ('CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO')),
    user_id VARCHAR(255),
    customer_id UUID,
    resource_type VARCHAR(50),
    resource_id UUID,
    action VARCHAR(100),
    result VARCHAR(20) CHECK (result IN ('SUCCESS', 'FAILURE', 'BLOCKED')),
    ip_address INET,
    user_agent TEXT,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
) PARTITION BY RANGE (created_at);

-- Partitioning by week for high-volume security events
CREATE TABLE audit.security_events_2025_w01 PARTITION OF audit.security_events
    FOR VALUES FROM ('2025-01-01') TO ('2025-01-08');

-- Indexes
CREATE INDEX idx_security_events_type ON audit.security_events(event_type);
CREATE INDEX idx_security_events_severity ON audit.security_events(severity);
CREATE INDEX idx_security_events_user ON audit.security_events(user_id);
CREATE INDEX idx_security_events_customer ON audit.security_events(customer_id);
CREATE INDEX idx_security_events_created ON audit.security_events(created_at DESC);
```

---

## 4. Data Security Architecture

### 4.1 Encryption Strategy

#### 4.1.1 Encryption at Rest
```sql
-- Enable Transparent Data Encryption (TDE) for the entire database
ALTER DATABASE ecommerce_db SET ENCRYPTION KEY = 'master_key_id';

-- Field-level encryption for PII using pgcrypto
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Encryption functions
CREATE OR REPLACE FUNCTION ecommerce.encrypt_pii(
    p_data TEXT,
    p_key TEXT DEFAULT current_setting('app.encryption_key')
) RETURNS BYTEA AS $$
BEGIN
    RETURN pgp_sym_encrypt(p_data, p_key, 'compress-algo=1, cipher-algo=aes256');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION ecommerce.decrypt_pii(
    p_data BYTEA,
    p_key TEXT DEFAULT current_setting('app.encryption_key')
) RETURNS TEXT AS $$
BEGIN
    RETURN pgp_sym_decrypt(p_data, p_key);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Hash function for lookups
CREATE OR REPLACE FUNCTION ecommerce.hash_pii(
    p_data TEXT
) RETURNS VARCHAR(64) AS $$
BEGIN
    RETURN encode(digest(p_data, 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql IMMUTABLE;
```

#### 4.1.2 Data Masking for Non-Production
```sql
-- Masking views for development/testing environments
CREATE OR REPLACE VIEW ecommerce.customers_masked AS
SELECT
    customer_id,
    customer_number,
    customer_type,
    CASE
        WHEN current_setting('app.environment') != 'production'
        THEN 'user_' || LEFT(customer_id::TEXT, 8) || '@example.com'
        ELSE email
    END as email,
    CASE
        WHEN current_setting('app.environment') != 'production'
        THEN '555-' || LPAD(FLOOR(RANDOM() * 10000)::TEXT, 4, '0')
        ELSE NULL -- Don't show phone in non-prod
    END as phone,
    company_name,
    customer_status,
    segment_id,
    loyalty_tier,
    created_at,
    updated_at
FROM ecommerce.customers;
```

### 4.2 Row-Level Security

#### 4.2.1 Multi-Tenant Isolation
```sql
-- Enable RLS for B2B customer isolation
ALTER TABLE ecommerce.orders ENABLE ROW LEVEL SECURITY;

-- Policy for B2B customers to only see their organization's orders
CREATE POLICY b2b_order_isolation ON ecommerce.orders
    FOR ALL
    TO application_role
    USING (
        customer_id IN (
            SELECT customer_id FROM ecommerce.customers
            WHERE parent_customer_id = current_setting('app.parent_customer_id')::UUID
               OR customer_id = current_setting('app.customer_id')::UUID
        )
    );

-- Policy for customer data access
CREATE POLICY customer_data_access ON ecommerce.customers
    FOR SELECT
    TO application_role
    USING (
        customer_id = current_setting('app.customer_id')::UUID
        OR parent_customer_id = current_setting('app.parent_customer_id')::UUID
    );
```

### 4.3 Access Control

#### 4.3.1 Database Roles
```sql
-- Create roles with appropriate permissions
CREATE ROLE ecommerce_read_only;
CREATE ROLE ecommerce_application;
CREATE ROLE ecommerce_admin;
CREATE ROLE ecommerce_analytics;

-- Read-only permissions
GRANT USAGE ON SCHEMA ecommerce TO ecommerce_read_only;
GRANT SELECT ON ALL TABLES IN SCHEMA ecommerce TO ecommerce_read_only;

-- Application permissions
GRANT USAGE ON SCHEMA ecommerce TO ecommerce_application;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA ecommerce TO ecommerce_application;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA ecommerce TO ecommerce_application;
-- Prevent deletion of critical data
REVOKE DELETE ON ecommerce.orders, ecommerce.order_items, ecommerce.payments FROM ecommerce_application;

-- Admin permissions
GRANT ALL PRIVILEGES ON SCHEMA ecommerce TO ecommerce_admin;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA ecommerce TO ecommerce_admin;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA ecommerce TO ecommerce_admin;

-- Analytics permissions
GRANT USAGE ON SCHEMA analytics TO ecommerce_analytics;
GRANT SELECT ON ALL TABLES IN SCHEMA analytics TO ecommerce_analytics;
```

---

## 5. Performance Optimization

### 5.1 Indexing Strategy

#### 5.1.1 Primary Indexes
```sql
-- Composite indexes for common queries
CREATE INDEX idx_orders_customer_status_date
    ON ecommerce.orders(customer_id, status, created_at DESC);

CREATE INDEX idx_order_items_order_variant
    ON ecommerce.order_items(order_id, variant_id);

CREATE INDEX idx_inventory_variant_available
    ON ecommerce.inventory(variant_id, quantity_available)
    WHERE quantity_available > 0;

-- Partial indexes for performance
CREATE INDEX idx_orders_pending
    ON ecommerce.orders(created_at)
    WHERE status = 'PENDING';

CREATE INDEX idx_carts_active
    ON ecommerce.carts(updated_at)
    WHERE status = 'ACTIVE';

-- Full-text search indexes
CREATE INDEX idx_products_search_gin
    ON ecommerce.products USING GIN (
        to_tsvector('english', name || ' ' || COALESCE(description, ''))
    );
```

#### 5.1.2 Foreign Key Indexes
```sql
-- Ensure all foreign keys have corresponding indexes
CREATE INDEX idx_fk_addresses_customer ON ecommerce.addresses(customer_id);
CREATE INDEX idx_fk_payment_methods_customer ON ecommerce.payment_methods(customer_id);
CREATE INDEX idx_fk_cart_items_cart ON ecommerce.cart_items(cart_id);
CREATE INDEX idx_fk_order_items_order ON ecommerce.order_items(order_id);
```

### 5.2 Partitioning Strategy

#### 5.2.1 Order Table Partitioning
```sql
-- Partition orders by month for better performance
CREATE TABLE ecommerce.orders (
    -- columns as defined above
) PARTITION BY RANGE (created_at);

-- Create partitions for each month
CREATE TABLE ecommerce.orders_2025_01 PARTITION OF ecommerce.orders
    FOR VALUES FROM ('2025-01-01') TO ('2025-02-01');

CREATE TABLE ecommerce.orders_2025_02 PARTITION OF ecommerce.orders
    FOR VALUES FROM ('2025-02-01') TO ('2025-03-01');

-- Automated partition creation
CREATE OR REPLACE FUNCTION create_monthly_partitions()
RETURNS void AS $$
DECLARE
    start_date date;
    end_date date;
    partition_name text;
BEGIN
    start_date := date_trunc('month', CURRENT_DATE + interval '1 month');
    end_date := start_date + interval '1 month';
    partition_name := 'orders_' || to_char(start_date, 'YYYY_MM');

    EXECUTE format('CREATE TABLE IF NOT EXISTS ecommerce.%I PARTITION OF ecommerce.orders FOR VALUES FROM (%L) TO (%L)',
        partition_name, start_date, end_date);
END;
$$ LANGUAGE plpgsql;

-- Schedule monthly execution
SELECT cron.schedule('create_partitions', '0 0 1 * *', 'SELECT create_monthly_partitions()');
```

#### 5.2.2 Audit Log Partitioning
```sql
-- Partition audit logs by week for high-volume data
CREATE TABLE audit.audit_log (
    -- columns as defined above
) PARTITION BY RANGE (created_at);

-- Auto-drop old partitions after 90 days
CREATE OR REPLACE FUNCTION drop_old_audit_partitions()
RETURNS void AS $$
DECLARE
    partition record;
BEGIN
    FOR partition IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'audit'
        AND tablename LIKE 'audit_log_%'
        AND tablename < 'audit_log_' || to_char(CURRENT_DATE - interval '90 days', 'YYYY_MM_DD')
    LOOP
        EXECUTE format('DROP TABLE IF EXISTS audit.%I', partition.tablename);
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

### 5.3 Query Optimization

#### 5.3.1 Materialized Views
```sql
-- Product catalog view with pre-calculated prices
CREATE MATERIALIZED VIEW ecommerce.product_catalog_view AS
SELECT
    p.product_id,
    p.sku,
    p.name,
    p.slug,
    p.status,
    pv.variant_id,
    pv.variant_sku,
    pv.attributes,
    pp.currency_code,
    pp.amount as current_price,
    pp.compare_at_amount,
    i.quantity_available,
    i.location_id
FROM ecommerce.products p
JOIN ecommerce.product_variants pv ON p.product_id = pv.product_id
LEFT JOIN LATERAL (
    SELECT * FROM ecommerce.product_prices
    WHERE variant_id = pv.variant_id
    AND price_type = 'REGULAR'
    AND (valid_from IS NULL OR valid_from <= NOW())
    AND (valid_to IS NULL OR valid_to > NOW())
    ORDER BY priority DESC, created_at DESC
    LIMIT 1
) pp ON true
LEFT JOIN ecommerce.inventory i ON pv.variant_id = i.variant_id
WHERE p.status = 'ACTIVE';

CREATE UNIQUE INDEX idx_product_catalog_view
    ON ecommerce.product_catalog_view(variant_id, location_id);

-- Refresh strategy
CREATE OR REPLACE FUNCTION refresh_product_catalog()
RETURNS void AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY ecommerce.product_catalog_view;
END;
$$ LANGUAGE plpgsql;

-- Schedule refresh every 5 minutes
SELECT cron.schedule('refresh_catalog', '*/5 * * * *', 'SELECT refresh_product_catalog()');
```

#### 5.3.2 Denormalized Reporting Tables
```sql
-- Daily sales summary for analytics
CREATE TABLE analytics.daily_sales_summary (
    summary_date DATE PRIMARY KEY,
    total_orders INT NOT NULL DEFAULT 0,
    total_revenue DECIMAL(15,2) NOT NULL DEFAULT 0,
    average_order_value DECIMAL(15,2),
    unique_customers INT NOT NULL DEFAULT 0,
    new_customers INT NOT NULL DEFAULT 0,
    returning_customers INT NOT NULL DEFAULT 0,
    top_products JSONB,
    top_categories JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Populate daily summary
CREATE OR REPLACE FUNCTION populate_daily_sales_summary(p_date DATE)
RETURNS void AS $$
BEGIN
    INSERT INTO analytics.daily_sales_summary (
        summary_date,
        total_orders,
        total_revenue,
        average_order_value,
        unique_customers,
        new_customers,
        returning_customers,
        top_products,
        top_categories
    )
    SELECT
        p_date,
        COUNT(DISTINCT o.order_id),
        SUM(o.total),
        AVG(o.total),
        COUNT(DISTINCT o.customer_id),
        COUNT(DISTINCT CASE
            WHEN c.created_at::DATE = p_date
            THEN o.customer_id
        END),
        COUNT(DISTINCT CASE
            WHEN c.created_at::DATE < p_date
            THEN o.customer_id
        END),
        jsonb_agg(DISTINCT tp.*) FILTER (WHERE tp.rank <= 10),
        jsonb_agg(DISTINCT tc.*) FILTER (WHERE tc.rank <= 10)
    FROM ecommerce.orders o
    JOIN ecommerce.customers c ON o.customer_id = c.customer_id
    LEFT JOIN LATERAL (
        SELECT
            oi.product_name,
            SUM(oi.quantity) as units_sold,
            SUM(oi.total_amount) as revenue,
            ROW_NUMBER() OVER (ORDER BY SUM(oi.total_amount) DESC) as rank
        FROM ecommerce.order_items oi
        WHERE oi.order_id = o.order_id
        GROUP BY oi.product_name
    ) tp ON true
    LEFT JOIN LATERAL (
        SELECT
            cat.name as category_name,
            COUNT(*) as order_count,
            SUM(oi.total_amount) as revenue,
            ROW_NUMBER() OVER (ORDER BY SUM(oi.total_amount) DESC) as rank
        FROM ecommerce.order_items oi
        JOIN ecommerce.product_variants pv ON oi.variant_id = pv.variant_id
        JOIN ecommerce.product_categories pc ON pv.product_id = pc.product_id
        JOIN ecommerce.categories cat ON pc.category_id = cat.category_id
        WHERE oi.order_id = o.order_id
        GROUP BY cat.name
    ) tc ON true
    WHERE o.placed_at::DATE = p_date
    GROUP BY p_date
    ON CONFLICT (summary_date) DO UPDATE SET
        total_orders = EXCLUDED.total_orders,
        total_revenue = EXCLUDED.total_revenue,
        average_order_value = EXCLUDED.average_order_value,
        unique_customers = EXCLUDED.unique_customers,
        new_customers = EXCLUDED.new_customers,
        returning_customers = EXCLUDED.returning_customers,
        top_products = EXCLUDED.top_products,
        top_categories = EXCLUDED.top_categories,
        created_at = NOW();
END;
$$ LANGUAGE plpgsql;
```

### 5.4 Caching Strategy

#### 5.4.1 Redis Cache Implementation
```yaml
# Cache key patterns and TTL
cache_config:
  product_catalog:
    key_pattern: "product:{product_id}"
    ttl: 3600 # 1 hour

  product_prices:
    key_pattern: "price:{variant_id}:{customer_segment}"
    ttl: 300 # 5 minutes

  inventory_availability:
    key_pattern: "inventory:{variant_id}:{location_id}"
    ttl: 60 # 1 minute

  customer_session:
    key_pattern: "session:{session_id}"
    ttl: 1800 # 30 minutes

  cart_data:
    key_pattern: "cart:{cart_token}"
    ttl: 86400 # 24 hours

  promotion_eligibility:
    key_pattern: "promo:{promotion_code}:{customer_id}"
    ttl: 300 # 5 minutes
```

#### 5.4.2 Cache Invalidation Strategy
```sql
-- Trigger-based cache invalidation
CREATE OR REPLACE FUNCTION invalidate_product_cache()
RETURNS TRIGGER AS $$
BEGIN
    -- Notify cache service to invalidate
    PERFORM pg_notify('cache_invalidation',
        json_build_object(
            'type', 'product',
            'id', COALESCE(NEW.product_id, OLD.product_id)
        )::text
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_invalidate_product_cache
    AFTER INSERT OR UPDATE OR DELETE ON ecommerce.products
    FOR EACH ROW EXECUTE FUNCTION invalidate_product_cache();
```

---

## 6. Data Governance & Compliance

### 6.1 Data Retention Policies

```sql
-- Data retention configuration
CREATE TABLE ecommerce.data_retention_policies (
    policy_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    table_name VARCHAR(100) NOT NULL UNIQUE,
    retention_days INT NOT NULL,
    archive_strategy VARCHAR(20) CHECK (archive_strategy IN ('DELETE', 'ARCHIVE', 'ANONYMIZE')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert retention policies
INSERT INTO ecommerce.data_retention_policies (table_name, retention_days, archive_strategy) VALUES
    ('ecommerce.orders', 2555, 'ARCHIVE'),        -- 7 years for financial records
    ('ecommerce.customers', 1095, 'ANONYMIZE'),   -- 3 years, then anonymize
    ('ecommerce.carts', 30, 'DELETE'),            -- 30 days for abandoned carts
    ('audit.audit_log', 90, 'ARCHIVE'),           -- 90 days active, then archive
    ('audit.security_events', 365, 'ARCHIVE');    -- 1 year for security events

-- Automated data retention function
CREATE OR REPLACE FUNCTION apply_retention_policies()
RETURNS void AS $$
DECLARE
    policy record;
BEGIN
    FOR policy IN
        SELECT * FROM ecommerce.data_retention_policies
        WHERE is_active = TRUE
    LOOP
        CASE policy.archive_strategy
            WHEN 'DELETE' THEN
                EXECUTE format('DELETE FROM %I WHERE created_at < NOW() - INTERVAL ''%s days''',
                    policy.table_name, policy.retention_days);
            WHEN 'ANONYMIZE' THEN
                -- Implement anonymization logic
                EXECUTE format('UPDATE %I SET
                    email_encrypted = ecommerce.encrypt_pii(''anonymized@example.com''),
                    phone_encrypted = NULL,
                    first_name_encrypted = ecommerce.encrypt_pii(''Anonymous''),
                    last_name_encrypted = ecommerce.encrypt_pii(''User'')
                    WHERE created_at < NOW() - INTERVAL ''%s days''',
                    policy.table_name, policy.retention_days);
            WHEN 'ARCHIVE' THEN
                -- Move to archive schema
                EXECUTE format('INSERT INTO archive.%I SELECT * FROM %I
                    WHERE created_at < NOW() - INTERVAL ''%s days''',
                    policy.table_name, policy.table_name, policy.retention_days);
                EXECUTE format('DELETE FROM %I WHERE created_at < NOW() - INTERVAL ''%s days''',
                    policy.table_name, policy.retention_days);
        END CASE;
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

### 6.2 GDPR Compliance Implementation

```sql
-- GDPR data subject requests
CREATE TABLE ecommerce.gdpr_requests (
    request_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL REFERENCES ecommerce.customers(customer_id),
    request_type VARCHAR(30) NOT NULL CHECK (request_type IN ('ACCESS', 'PORTABILITY', 'ERASURE', 'RECTIFICATION')),
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}'
);

-- Right to erasure (Right to be forgotten)
CREATE OR REPLACE FUNCTION gdpr_erase_customer(p_customer_id UUID)
RETURNS void AS $$
BEGIN
    -- Anonymize customer data
    UPDATE ecommerce.customers SET
        email_encrypted = ecommerce.encrypt_pii('deleted@example.com'),
        email_hash = ecommerce.hash_pii('deleted@example.com'),
        phone_encrypted = NULL,
        phone_hash = NULL,
        first_name_encrypted = NULL,
        last_name_encrypted = NULL,
        tax_id_encrypted = NULL,
        customer_status = 'DELETED',
        gdpr_consent = FALSE,
        ccpa_opt_out = TRUE,
        data_retention_date = NOW()
    WHERE customer_id = p_customer_id;

    -- Delete addresses
    DELETE FROM ecommerce.addresses WHERE customer_id = p_customer_id;

    -- Delete payment methods
    DELETE FROM ecommerce.payment_methods WHERE customer_id = p_customer_id;

    -- Log the erasure
    INSERT INTO audit.gdpr_requests (customer_id, request_type, status, completed_at)
    VALUES (p_customer_id, 'ERASURE', 'COMPLETED', NOW());
END;
$$ LANGUAGE plpgsql;

-- Right to data portability
CREATE OR REPLACE FUNCTION gdpr_export_customer_data(p_customer_id UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'customer', row_to_json(c.*),
        'addresses', json_agg(DISTINCT a.*),
        'orders', json_agg(DISTINCT o.*),
        'order_items', json_agg(DISTINCT oi.*)
    ) INTO result
    FROM ecommerce.customers c
    LEFT JOIN ecommerce.addresses a ON c.customer_id = a.customer_id
    LEFT JOIN ecommerce.orders o ON c.customer_id = o.customer_id
    LEFT JOIN ecommerce.order_items oi ON o.order_id = oi.order_id
    WHERE c.customer_id = p_customer_id
    GROUP BY c.customer_id;

    RETURN result;
END;
$$ LANGUAGE plpgsql;
```

### 6.3 PCI DSS Compliance

```sql
-- PCI DSS audit requirements
CREATE TABLE audit.pci_access_log (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) NOT NULL,
    action VARCHAR(50) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id UUID,
    ip_address INET,
    success BOOLEAN NOT NULL,
    failure_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
) PARTITION BY RANGE (created_at);

-- No credit card data storage - only tokens
ALTER TABLE ecommerce.payment_methods
    ADD CONSTRAINT chk_no_card_numbers
    CHECK (token_encrypted !~ '[0-9]{13,19}');

-- Audit all access to payment data
CREATE OR REPLACE FUNCTION audit_payment_access()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit.pci_access_log (
        user_id, action, resource_type, resource_id,
        ip_address, success, created_at
    ) VALUES (
        current_user, TG_OP, 'payment_methods',
        COALESCE(NEW.payment_method_id, OLD.payment_method_id),
        inet_client_addr(), TRUE, NOW()
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_audit_payment_access
    AFTER INSERT OR UPDATE OR DELETE ON ecommerce.payment_methods
    FOR EACH ROW EXECUTE FUNCTION audit_payment_access();
```

---

## 7. Scalability Architecture

### 7.1 Read/Write Splitting

```sql
-- Connection pooling configuration for read replicas
-- pgBouncer configuration
[databases]
ecommerce_primary = host=primary.db.example.com port=5432 dbname=ecommerce
ecommerce_replica1 = host=replica1.db.example.com port=5432 dbname=ecommerce
ecommerce_replica2 = host=replica2.db.example.com port=5432 dbname=ecommerce

[pgbouncer]
pool_mode = transaction
max_client_conn = 1000
default_pool_size = 25
min_pool_size = 5
reserve_pool_size = 5
```

### 7.2 Sharding Strategy

```sql
-- Customer-based sharding for B2B isolation
CREATE OR REPLACE FUNCTION get_shard_for_customer(p_customer_id UUID)
RETURNS INT AS $$
BEGIN
    -- Simple hash-based sharding (4 shards)
    RETURN (hashtext(p_customer_id::text) & 3) + 1;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Shard-aware routing
CREATE OR REPLACE FUNCTION route_to_shard(p_customer_id UUID)
RETURNS TEXT AS $$
DECLARE
    shard_num INT;
BEGIN
    shard_num := get_shard_for_customer(p_customer_id);
    RETURN format('ecommerce_shard_%s', shard_num);
END;
$$ LANGUAGE plpgsql IMMUTABLE;
```

### 7.3 Event Sourcing Implementation

```sql
-- Event store for audit and replay capability
CREATE TABLE ecommerce.domain_events (
    event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aggregate_id UUID NOT NULL,
    aggregate_type VARCHAR(50) NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    event_version INT NOT NULL,
    event_data JSONB NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_by VARCHAR(255) NOT NULL
) PARTITION BY RANGE (created_at);

-- Create event stream indexes
CREATE INDEX idx_domain_events_aggregate
    ON ecommerce.domain_events(aggregate_id, event_version);
CREATE INDEX idx_domain_events_type
    ON ecommerce.domain_events(event_type);
CREATE INDEX idx_domain_events_created
    ON ecommerce.domain_events(created_at DESC);

-- Event projections for read models
CREATE OR REPLACE FUNCTION project_order_events()
RETURNS void AS $$
DECLARE
    event record;
BEGIN
    FOR event IN
        SELECT * FROM ecommerce.domain_events
        WHERE aggregate_type = 'Order'
        AND created_at > NOW() - INTERVAL '1 hour'
        ORDER BY created_at, event_version
    LOOP
        -- Project events to read model
        CASE event.event_type
            WHEN 'OrderPlaced' THEN
                -- Update order read model
                NULL;
            WHEN 'OrderCancelled' THEN
                -- Update order status
                NULL;
            WHEN 'OrderShipped' THEN
                -- Update fulfillment status
                NULL;
        END CASE;
    END LOOP;
END;
$$ LANGUAGE plpgsql;
```

### 7.4 CQRS Implementation

```sql
-- Command model (write-optimized)
CREATE SCHEMA command;

-- Simplified command tables for writes
CREATE TABLE command.place_order_commands (
    command_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    items JSONB NOT NULL,
    shipping_address JSONB NOT NULL,
    payment_method JSONB NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Query model (read-optimized)
CREATE SCHEMA query;

-- Denormalized view for order queries
CREATE MATERIALIZED VIEW query.order_summary AS
SELECT
    o.order_id,
    o.order_number,
    o.customer_id,
    c.email,
    c.first_name_encrypted,
    c.last_name_encrypted,
    o.status,
    o.total,
    o.created_at,
    json_agg(
        json_build_object(
            'product_name', oi.product_name,
            'quantity', oi.quantity,
            'price', oi.price_amount
        )
    ) as items
FROM ecommerce.orders o
JOIN ecommerce.customers c ON o.customer_id = c.customer_id
JOIN ecommerce.order_items oi ON o.order_id = oi.order_id
GROUP BY o.order_id, o.order_number, o.customer_id,
         c.email, c.first_name_encrypted, c.last_name_encrypted;

CREATE INDEX idx_order_summary_customer
    ON query.order_summary(customer_id);
CREATE INDEX idx_order_summary_created
    ON query.order_summary(created_at DESC);
```

---

## 8. Backup & Recovery Strategy

### 8.1 Backup Configuration

```sql
-- Backup strategy configuration
CREATE TABLE ecommerce.backup_configuration (
    config_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    backup_type VARCHAR(20) NOT NULL CHECK (backup_type IN ('FULL', 'INCREMENTAL', 'DIFFERENTIAL')),
    frequency VARCHAR(20) NOT NULL,
    retention_days INT NOT NULL,
    encryption_enabled BOOLEAN DEFAULT TRUE,
    compression_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Insert backup policies
INSERT INTO ecommerce.backup_configuration (backup_type, frequency, retention_days) VALUES
    ('FULL', 'WEEKLY', 35),        -- Weekly full backups, keep for 5 weeks
    ('DIFFERENTIAL', 'DAILY', 14), -- Daily differential, keep for 2 weeks
    ('INCREMENTAL', 'HOURLY', 7);  -- Hourly incremental, keep for 1 week
```

### 8.2 Point-in-Time Recovery

```sql
-- Enable WAL archiving for PITR
ALTER SYSTEM SET wal_level = 'replica';
ALTER SYSTEM SET archive_mode = 'on';
ALTER SYSTEM SET archive_command = 'test ! -f /backup/wal/%f && cp %p /backup/wal/%f';
ALTER SYSTEM SET archive_timeout = '300';

-- Recovery configuration
-- recovery.conf
restore_command = 'cp /backup/wal/%f %p'
recovery_target_time = '2025-01-17 12:00:00'
recovery_target_action = 'promote'
```

### 8.3 Disaster Recovery

```yaml
# Disaster Recovery Configuration
disaster_recovery:
  rto_target: 4_hours  # Recovery Time Objective
  rpo_target: 1_hour   # Recovery Point Objective

  primary_region: us-east-1
  dr_region: us-west-2

  replication:
    type: streaming
    mode: asynchronous
    lag_alert_threshold: 60_seconds

  failover:
    automatic: false
    health_check_interval: 30_seconds
    failure_threshold: 3

  testing:
    frequency: quarterly
    test_type: full_failover_simulation
```

---

## 9. Migration Strategy

### 9.1 Schema Versioning

```sql
-- Database migration tracking
CREATE TABLE ecommerce.schema_migrations (
    version VARCHAR(20) PRIMARY KEY,
    description TEXT NOT NULL,
    script_name VARCHAR(255) NOT NULL,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    applied_by VARCHAR(255) NOT NULL DEFAULT CURRENT_USER,
    execution_time_ms INT,
    checksum VARCHAR(64)
);

-- Migration validation
CREATE OR REPLACE FUNCTION validate_migration(p_version VARCHAR)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM ecommerce.schema_migrations
        WHERE version = p_version
    );
END;
$$ LANGUAGE plpgsql;
```

### 9.2 Zero-Downtime Migration Patterns

```sql
-- Blue-Green deployment support
CREATE SCHEMA ecommerce_blue;
CREATE SCHEMA ecommerce_green;

-- Parallel schema updates
CREATE OR REPLACE FUNCTION switch_schema(p_active VARCHAR)
RETURNS void AS $$
BEGIN
    IF p_active = 'blue' THEN
        ALTER SCHEMA ecommerce RENAME TO ecommerce_old;
        ALTER SCHEMA ecommerce_blue RENAME TO ecommerce;
        ALTER SCHEMA ecommerce_old RENAME TO ecommerce_green;
    ELSE
        ALTER SCHEMA ecommerce RENAME TO ecommerce_old;
        ALTER SCHEMA ecommerce_green RENAME TO ecommerce;
        ALTER SCHEMA ecommerce_old RENAME TO ecommerce_blue;
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Backward compatible column addition
ALTER TABLE ecommerce.customers
    ADD COLUMN IF NOT EXISTS new_field VARCHAR(100);

-- Populate new column in batches
DO $$
DECLARE
    batch_size INT := 1000;
    offset_val INT := 0;
    total_rows INT;
BEGIN
    SELECT COUNT(*) INTO total_rows FROM ecommerce.customers;

    WHILE offset_val < total_rows LOOP
        UPDATE ecommerce.customers
        SET new_field = 'default_value'
        WHERE customer_id IN (
            SELECT customer_id
            FROM ecommerce.customers
            ORDER BY customer_id
            LIMIT batch_size
            OFFSET offset_val
        );

        offset_val := offset_val + batch_size;
        PERFORM pg_sleep(0.1); -- Throttle updates
    END LOOP;
END $$;
```

---

## 10. Operational Considerations

### 10.1 Monitoring Queries

```sql
-- Performance monitoring views
CREATE VIEW ecommerce.database_health AS
SELECT
    'connections' as metric,
    count(*) as value,
    max_connections as threshold
FROM pg_stat_activity,
    (SELECT setting::int as max_connections
     FROM pg_settings WHERE name = 'max_connections') s
UNION ALL
SELECT
    'long_running_queries',
    count(*),
    5
FROM pg_stat_activity
WHERE state != 'idle'
AND query_start < NOW() - INTERVAL '5 minutes'
UNION ALL
SELECT
    'table_bloat_pct',
    ROUND(AVG(n_dead_tup::numeric / NULLIF(n_live_tup, 0) * 100), 2),
    20
FROM pg_stat_user_tables
UNION ALL
SELECT
    'cache_hit_ratio',
    ROUND(sum(heap_blks_hit)::numeric /
          NULLIF(sum(heap_blks_hit) + sum(heap_blks_read), 0) * 100, 2),
    95
FROM pg_statio_user_tables;

-- Slow query monitoring
CREATE OR REPLACE FUNCTION log_slow_queries()
RETURNS TABLE (
    query_duration interval,
    query_text text,
    username text,
    database text,
    started_at timestamptz
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        NOW() - query_start as query_duration,
        query as query_text,
        usename as username,
        datname as database,
        query_start as started_at
    FROM pg_stat_activity
    WHERE state != 'idle'
    AND NOW() - query_start > INTERVAL '1 second'
    ORDER BY query_duration DESC;
END;
$$ LANGUAGE plpgsql;
```

### 10.2 Maintenance Procedures

```sql
-- Automated maintenance tasks
CREATE OR REPLACE FUNCTION perform_maintenance()
RETURNS void AS $$
BEGIN
    -- Update statistics
    ANALYZE ecommerce.orders;
    ANALYZE ecommerce.order_items;
    ANALYZE ecommerce.products;
    ANALYZE ecommerce.inventory;

    -- Reindex critical tables
    REINDEX TABLE CONCURRENTLY ecommerce.orders;
    REINDEX TABLE CONCURRENTLY ecommerce.inventory;

    -- Clean up old partitions
    PERFORM drop_old_audit_partitions();

    -- Vacuum tables with high churn
    VACUUM (ANALYZE) ecommerce.carts;
    VACUUM (ANALYZE) ecommerce.inventory;

    -- Update materialized views
    REFRESH MATERIALIZED VIEW CONCURRENTLY ecommerce.product_catalog_view;

    -- Log maintenance completion
    INSERT INTO audit.maintenance_log (task, completed_at)
    VALUES ('daily_maintenance', NOW());
END;
$$ LANGUAGE plpgsql;

-- Schedule maintenance
SELECT cron.schedule('daily_maintenance', '0 2 * * *', 'SELECT perform_maintenance()');
```

### 10.3 Health Checks

```sql
-- Database health check endpoint
CREATE OR REPLACE FUNCTION health_check()
RETURNS TABLE (
    check_name VARCHAR,
    status VARCHAR,
    details TEXT
) AS $$
BEGIN
    -- Check database connectivity
    RETURN QUERY
    SELECT 'database_connection'::VARCHAR,
           'healthy'::VARCHAR,
           'Connected to ' || current_database()::TEXT;

    -- Check critical tables
    RETURN QUERY
    SELECT 'critical_tables'::VARCHAR,
           CASE
               WHEN COUNT(*) = 6 THEN 'healthy'::VARCHAR
               ELSE 'unhealthy'::VARCHAR
           END,
           'Found ' || COUNT(*) || ' of 6 critical tables'::TEXT
    FROM information_schema.tables
    WHERE table_schema = 'ecommerce'
    AND table_name IN ('customers', 'products', 'orders',
                       'inventory', 'carts', 'payments');

    -- Check replication lag
    RETURN QUERY
    SELECT 'replication_lag'::VARCHAR,
           CASE
               WHEN MAX(replay_lag) < INTERVAL '1 minute' THEN 'healthy'::VARCHAR
               WHEN MAX(replay_lag) < INTERVAL '5 minutes' THEN 'warning'::VARCHAR
               ELSE 'unhealthy'::VARCHAR
           END,
           'Max lag: ' || COALESCE(MAX(replay_lag)::TEXT, 'No replicas')
    FROM pg_stat_replication;

    -- Check connection pool
    RETURN QUERY
    SELECT 'connection_pool'::VARCHAR,
           CASE
               WHEN (COUNT(*) * 100.0 / max_conn) < 80 THEN 'healthy'::VARCHAR
               WHEN (COUNT(*) * 100.0 / max_conn) < 90 THEN 'warning'::VARCHAR
               ELSE 'unhealthy'::VARCHAR
           END,
           COUNT(*) || ' of ' || max_conn || ' connections used'::TEXT
    FROM pg_stat_activity,
         (SELECT setting::INT as max_conn
          FROM pg_settings WHERE name = 'max_connections') s
    GROUP BY max_conn;
END;
$$ LANGUAGE plpgsql;
```

---

## 11. Critical Database Patterns

### 11.1 Inventory Management Pattern

```sql
-- Atomic inventory management with proper locking
CREATE OR REPLACE FUNCTION process_order_inventory(p_order_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    item record;
    reservation record;
    success BOOLEAN := TRUE;
BEGIN
    -- Start transaction with appropriate isolation
    SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;

    -- Process each order item
    FOR item IN
        SELECT oi.*, o.customer_id
        FROM ecommerce.order_items oi
        JOIN ecommerce.orders o ON oi.order_id = o.order_id
        WHERE oi.order_id = p_order_id
        FOR UPDATE
    LOOP
        -- Find and claim reservation
        SELECT * INTO reservation
        FROM ecommerce.inventory_reservations
        WHERE order_id = p_order_id
        AND variant_id = item.variant_id
        FOR UPDATE SKIP LOCKED
        LIMIT 1;

        IF NOT FOUND THEN
            -- Try to reserve inventory
            success := ecommerce.reserve_inventory(
                item.variant_id,
                (SELECT location_id FROM ecommerce.inventory
                 WHERE variant_id = item.variant_id
                 AND quantity_available >= item.quantity
                 LIMIT 1),
                item.quantity
            );

            IF NOT success THEN
                RAISE EXCEPTION 'Insufficient inventory for variant %', item.variant_id;
            END IF;
        END IF;

        -- Decrement actual inventory
        UPDATE ecommerce.inventory
        SET quantity_on_hand = quantity_on_hand - item.quantity,
            quantity_reserved = quantity_reserved - item.quantity,
            version = version + 1
        WHERE variant_id = item.variant_id
        AND quantity_on_hand >= item.quantity;

        IF NOT FOUND THEN
            RAISE EXCEPTION 'Inventory update failed for variant %', item.variant_id;
        END IF;

        -- Release reservation
        UPDATE ecommerce.inventory_reservations
        SET released_at = NOW()
        WHERE order_id = p_order_id
        AND variant_id = item.variant_id;
    END LOOP;

    RETURN success;
EXCEPTION
    WHEN OTHERS THEN
        -- Log the error
        INSERT INTO audit.inventory_errors (
            order_id, error_message, created_at
        ) VALUES (
            p_order_id, SQLERRM, NOW()
        );
        RAISE;
END;
$$ LANGUAGE plpgsql;
```

### 11.2 Price Calculation Pattern

```sql
-- Secure price calculation with validation
CREATE OR REPLACE FUNCTION calculate_order_total(p_order_id UUID)
RETURNS TABLE (
    subtotal DECIMAL(15,2),
    tax_amount DECIMAL(15,2),
    shipping_amount DECIMAL(15,2),
    discount_amount DECIMAL(15,2),
    total DECIMAL(15,2)
) AS $$
DECLARE
    v_subtotal DECIMAL(15,2) := 0;
    v_tax_amount DECIMAL(15,2) := 0;
    v_shipping_amount DECIMAL(15,2) := 0;
    v_discount_amount DECIMAL(15,2) := 0;
    v_total DECIMAL(15,2) := 0;
BEGIN
    -- Calculate subtotal from server-side prices
    SELECT COALESCE(SUM(
        oi.quantity * pp.amount
    ), 0) INTO v_subtotal
    FROM ecommerce.order_items oi
    JOIN ecommerce.product_prices pp ON oi.variant_id = pp.variant_id
    WHERE oi.order_id = p_order_id
    AND pp.price_type = 'REGULAR'
    AND (pp.valid_from IS NULL OR pp.valid_from <= NOW())
    AND (pp.valid_to IS NULL OR pp.valid_to > NOW());

    -- Calculate tax (simplified - would integrate with tax service)
    v_tax_amount := v_subtotal * 0.08; -- 8% tax rate

    -- Calculate shipping (simplified - would use shipping service)
    v_shipping_amount := CASE
        WHEN v_subtotal >= 100 THEN 0  -- Free shipping over $100
        ELSE 10.00  -- Flat rate
    END;

    -- Calculate discounts from applied promotions
    SELECT COALESCE(SUM(pu.discount_amount), 0) INTO v_discount_amount
    FROM ecommerce.promotion_usage pu
    WHERE pu.order_id = p_order_id;

    -- Calculate total with validation
    v_total := v_subtotal + v_tax_amount + v_shipping_amount - v_discount_amount;

    IF v_total < 0 THEN
        RAISE EXCEPTION 'Invalid total calculation: negative amount';
    END IF;

    -- Log price calculation for audit
    INSERT INTO audit.price_calculations (
        order_id, subtotal, tax_amount, shipping_amount,
        discount_amount, total, calculated_at
    ) VALUES (
        p_order_id, v_subtotal, v_tax_amount, v_shipping_amount,
        v_discount_amount, v_total, NOW()
    );

    RETURN QUERY SELECT v_subtotal, v_tax_amount, v_shipping_amount,
                        v_discount_amount, v_total;
END;
$$ LANGUAGE plpgsql;
```

### 11.3 Order State Machine Pattern

```sql
-- Order state transitions with validation
CREATE TYPE order_status AS ENUM (
    'DRAFT', 'PENDING', 'CONFIRMED', 'PROCESSING',
    'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'
);

-- Valid state transitions
CREATE TABLE ecommerce.order_state_transitions (
    from_status order_status NOT NULL,
    to_status order_status NOT NULL,
    role_required VARCHAR(50),
    PRIMARY KEY (from_status, to_status)
);

INSERT INTO ecommerce.order_state_transitions VALUES
    ('DRAFT', 'PENDING', NULL),
    ('PENDING', 'CONFIRMED', NULL),
    ('PENDING', 'CANCELLED', 'customer'),
    ('CONFIRMED', 'PROCESSING', 'system'),
    ('CONFIRMED', 'CANCELLED', 'admin'),
    ('PROCESSING', 'SHIPPED', 'fulfillment'),
    ('SHIPPED', 'DELIVERED', 'system'),
    ('DELIVERED', 'REFUNDED', 'admin');

-- State transition function
CREATE OR REPLACE FUNCTION transition_order_status(
    p_order_id UUID,
    p_new_status VARCHAR,
    p_user_role VARCHAR DEFAULT 'system'
) RETURNS BOOLEAN AS $$
DECLARE
    v_current_status VARCHAR;
    v_valid BOOLEAN;
BEGIN
    -- Get current status with lock
    SELECT status INTO v_current_status
    FROM ecommerce.orders
    WHERE order_id = p_order_id
    FOR UPDATE;

    -- Check if transition is valid
    SELECT EXISTS(
        SELECT 1 FROM ecommerce.order_state_transitions
        WHERE from_status::text = v_current_status
        AND to_status::text = p_new_status
        AND (role_required IS NULL OR role_required = p_user_role)
    ) INTO v_valid;

    IF NOT v_valid THEN
        RAISE EXCEPTION 'Invalid state transition from % to % for role %',
            v_current_status, p_new_status, p_user_role;
    END IF;

    -- Update order status
    UPDATE ecommerce.orders
    SET status = p_new_status,
        updated_at = NOW(),
        version = version + 1
    WHERE order_id = p_order_id;

    -- Record transition in history
    INSERT INTO ecommerce.order_status_history (
        order_id, from_status, to_status, status_type, created_by
    ) VALUES (
        p_order_id, v_current_status, p_new_status, 'ORDER', p_user_role
    );

    -- Trigger side effects based on new status
    CASE p_new_status
        WHEN 'CONFIRMED' THEN
            -- Reserve inventory
            PERFORM process_order_inventory(p_order_id);
        WHEN 'CANCELLED' THEN
            -- Release inventory
            PERFORM release_order_inventory(p_order_id);
        WHEN 'SHIPPED' THEN
            -- Notify customer
            PERFORM pg_notify('order_shipped', p_order_id::text);
    END CASE;

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
```

---

## Summary

This comprehensive database architecture provides:

### Key Achievements

1. **Complete Schema Design**: All entities from business requirements with proper relationships
2. **Security by Design**: Field-level encryption, RLS, audit logging, PCI DSS compliance
3. **Performance Optimization**: Strategic indexing, partitioning, caching, and materialized views
4. **Scalability**: Read replicas, sharding strategy, event sourcing, CQRS patterns
5. **Data Governance**: GDPR/CCPA compliance, retention policies, audit trails
6. **Operational Excellence**: Monitoring, health checks, automated maintenance

### Technology Recommendations

- **Primary Database**: PostgreSQL 15+ for ACID compliance and advanced features
- **Cache Layer**: Redis for session management and hot data caching
- **Event Store**: Apache Kafka for event sourcing and integration
- **Search**: Elasticsearch for product search (optional)

### Critical Design Patterns

1. **Inventory Locking**: Pessimistic locking with atomic operations prevents overselling
2. **Price Integrity**: Server-side calculation with audit trail prevents manipulation
3. **Order State Machine**: Validated transitions ensure business rule compliance
4. **Multi-Tenant Isolation**: Row-level security for B2B customer separation
5. **Event Sourcing**: Complete audit trail and replay capability

### Trade-offs and Considerations

1. **Consistency vs Performance**: Chose strong consistency for financial data, eventual consistency for analytics
2. **Storage vs Speed**: Denormalization in read models trades storage for query performance
3. **Complexity vs Scalability**: Event sourcing adds complexity but enables horizontal scaling
4. **Security vs Usability**: Encryption adds overhead but ensures compliance

### Development Team Considerations

1. **Migration Strategy**: Use versioned migrations with zero-downtime patterns
2. **Testing**: Implement database unit tests for critical functions
3. **Monitoring**: Set up alerts for slow queries, replication lag, connection pool exhaustion
4. **Documentation**: Maintain data dictionary and ER diagrams
5. **Training**: Team needs PostgreSQL, Redis, and event-driven architecture expertise

### Next Steps

1. Review and approve the architecture with stakeholders
2. Set up development and staging environments
3. Implement CI/CD pipeline with database migrations
4. Create database unit tests for critical functions
5. Establish monitoring and alerting
6. Plan phased implementation starting with core entities
7. Schedule security and performance testing

---

**Document Status**: Final
**Review Required By**: Database Team, Security Team, Architecture Review Board
**Implementation Timeline**: 3-4 months for full implementation
**Estimated Effort**: 400-500 developer hours