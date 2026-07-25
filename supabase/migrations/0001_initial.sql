-- INITIAL SCHEMA SINGLE-TENANT

-- Remover schemas antigos (cuidado se houver em prod, mas como é MVP):

-- Tabela Settings (configurações da única empresa)
CREATE TABLE settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(150),
    whatsapp VARCHAR(20),
    email VARCHAR(150),
    theme VARCHAR(20) DEFAULT 'light',
    currency VARCHAR(10) DEFAULT 'BRL',
    maintenance_mode BOOLEAN DEFAULT FALSE,
    logo_url TEXT,
    banner_url TEXT,
    primary_color VARCHAR(20),
    secondary_color VARCHAR(20),
    city VARCHAR(80),
    state VARCHAR(2),
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);

-- Tabela Administrators
-- Usa Auth nativo do Supabase + tabela claims (opcional)
CREATE TABLE administrators (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    name VARCHAR(150),
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT now()
);

-- Tabela Customers
-- Autenticação baseada em telefone via Next.js e senha (hash)
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    cpf VARCHAR(11) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    birth_date DATE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

-- Tabela Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

-- Tabela Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID REFERENCES categories(id),
    sku VARCHAR(100),
    barcode VARCHAR(100),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    description TEXT,
    brand VARCHAR(150),
    cost_price NUMERIC(10,2),
    sale_price NUMERIC(10,2) CHECK (sale_price >= 0),
    promotional_price NUMERIC(10,2) CHECK (promotional_price >= 0 AND promotional_price < sale_price),
    stock_quantity INTEGER DEFAULT 0 CHECK (stock_quantity >= 0),
    minimum_stock INTEGER DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now(),
    deleted_at TIMESTAMP
);

-- Restrição customizada via Index parcial para slug unico no soft delete
CREATE UNIQUE INDEX products_slug_key ON products(slug) WHERE deleted_at IS NULL;

-- Tabela Product Images
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id),
    image_url TEXT NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_cover BOOLEAN DEFAULT FALSE
);

-- Tabela Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    order_number SERIAL,
    subtotal NUMERIC(10,2),
    discount NUMERIC(10,2) DEFAULT 0,
    total NUMERIC(10,2),
    status VARCHAR(50) DEFAULT 'draft',
    whatsapp_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT now()
);

-- Tabela Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id),
    product_id UUID REFERENCES products(id),
    quantity INTEGER CHECK (quantity > 0),
    unit_price NUMERIC(10,2),
    total NUMERIC(10,2)
);

-- Tabela Favorites (Lista de desejos inteligente)
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    product_id UUID REFERENCES products(id),
    created_at TIMESTAMP DEFAULT now(),
    UNIQUE(customer_id, product_id)
);

-- Tabela Reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    order_id UUID REFERENCES orders(id),
    product_id UUID REFERENCES products(id),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT now()
);

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_settings_modtime BEFORE UPDATE ON settings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_customers_modtime BEFORE UPDATE ON customers FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_products_modtime BEFORE UPDATE ON products FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- RLS (Single-Tenant)
ALTER TABLE administrators ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Politicas default simplificadas para Administrador (Auth nativo Supabase)
CREATE POLICY "Admins have full access to settings" ON settings USING (auth.uid() IN (SELECT id FROM administrators));
CREATE POLICY "Admins have full access to categories" ON categories USING (auth.uid() IN (SELECT id FROM administrators));
CREATE POLICY "Admins have full access to products" ON products USING (auth.uid() IN (SELECT id FROM administrators));
CREATE POLICY "Admins have full access to customers" ON customers USING (auth.uid() IN (SELECT id FROM administrators));
CREATE POLICY "Admins have full access to orders" ON orders USING (auth.uid() IN (SELECT id FROM administrators));
CREATE POLICY "Admins have full access to reviews" ON reviews USING (auth.uid() IN (SELECT id FROM administrators));

-- Categorias e produtos publicos para visitantes
CREATE POLICY "Public categories are viewable by everyone" ON categories FOR SELECT USING (active = TRUE AND deleted_at IS NULL);
CREATE POLICY "Public products are viewable by everyone" ON products FOR SELECT USING (active = TRUE AND deleted_at IS NULL);
CREATE POLICY "Public images are viewable by everyone" ON product_images FOR SELECT USING (true);
CREATE POLICY "Public reviews are viewable by everyone" ON reviews FOR SELECT USING (approved = TRUE);
