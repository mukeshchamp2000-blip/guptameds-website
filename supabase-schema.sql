-- ==========================================
-- GUPTA MEDICAL STORE - PRODUCTION SCHEMA
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. profiles
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone_number TEXT,
    role TEXT DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. categories
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id),
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. products (Master Medicine Table)
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    medicine_name TEXT NOT NULL,
    generic_name TEXT,
    brand_name TEXT,
    manufacturer TEXT,
    salt_composition TEXT,
    strength TEXT,
    dosage_form TEXT,
    pack_size TEXT,
    category_id UUID REFERENCES categories(id),
    subcategory TEXT,
    disease_category TEXT,
    prescription_required BOOLEAN DEFAULT false,
    description TEXT,
    uses JSONB,
    benefits JSONB,
    dosage_information TEXT,
    side_effects JSONB,
    warnings JSONB,
    contraindications JSONB,
    drug_interactions JSONB,
    pregnancy_information TEXT,
    breastfeeding_information TEXT,
    kidney_warning TEXT,
    liver_warning TEXT,
    driving_warning TEXT,
    alcohol_warning TEXT,
    storage_information TEXT,
    ingredients JSONB,
    alternative_medicines JSONB,
    similar_products JSONB,
    search_keywords JSONB,
    seo_title TEXT,
    seo_description TEXT,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. product_batches (Inventory & Pricing)
CREATE TABLE IF NOT EXISTS product_batches (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
    sku TEXT UNIQUE NOT NULL,
    batch_number TEXT NOT NULL,
    manufacturing_date DATE,
    expiry_date DATE,
    mrp DECIMAL(10, 2) NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    discount_percentage DECIMAL(5, 2) DEFAULT 0,
    stock_quantity INTEGER DEFAULT 0 NOT NULL,
    minimum_order_quantity INTEGER DEFAULT 1,
    maximum_order_quantity INTEGER DEFAULT 10,
    supplier_name TEXT,
    supplier_invoice TEXT,
    purchase_price DECIMAL(10, 2),
    gst_percentage DECIMAL(5, 2),
    hsn_code TEXT,
    warehouse_location TEXT,
    availability TEXT DEFAULT 'In Stock',
    low_stock_threshold INTEGER DEFAULT 5,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. addresses
CREATE TABLE IF NOT EXISTS addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. prescriptions
CREATE TABLE IF NOT EXISTS prescriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    file_url TEXT NOT NULL,
    status TEXT DEFAULT 'Pending' CHECK (status IN ('Pending', 'Under Review', 'Approved', 'Rejected', 'Fulfilled')),
    admin_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. orders
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES profiles(id) NOT NULL,
    prescription_id UUID REFERENCES prescriptions(id),
    status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'CONFIRMED', 'PROCESSING', 'READY_FOR_DISPATCH', 'SHIPPED', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED', 'REFUND_PENDING', 'REFUNDED')),
    payment_method TEXT DEFAULT 'COD',
    payment_status TEXT DEFAULT 'PENDING' CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED')),
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT,
    subtotal DECIMAL(10, 2) NOT NULL,
    delivery_charge DECIMAL(10, 2) DEFAULT 0,
    discount DECIMAL(10, 2) DEFAULT 0,
    grand_total DECIMAL(10, 2) NOT NULL,
    shipping_name TEXT NOT NULL,
    shipping_phone TEXT NOT NULL,
    shipping_address TEXT NOT NULL,
    shipping_city TEXT NOT NULL,
    shipping_state TEXT NOT NULL,
    shipping_postal_code TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. order_items
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES products(id) NOT NULL,
    batch_id UUID REFERENCES product_batches(id) NOT NULL,
    quantity INTEGER NOT NULL,
    mrp DECIMAL(10, 2) NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. order_status_history
CREATE TABLE IF NOT EXISTS order_status_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
    status TEXT NOT NULL,
    notes TEXT,
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. admin_users
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. website_settings
CREATE TABLE IF NOT EXISTS website_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    setting_key TEXT UNIQUE NOT NULL,
    setting_value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==========================================
-- SEARCH FUNCTION
-- ==========================================
CREATE OR REPLACE FUNCTION search_medicines(search_query TEXT)
RETURNS TABLE (
    product_id UUID,
    medicine_name TEXT,
    generic_name TEXT,
    brand_name TEXT,
    manufacturer TEXT,
    salt_composition TEXT,
    strength TEXT,
    dosage_form TEXT,
    pack_size TEXT,
    category_id UUID,
    subcategory TEXT,
    disease_category TEXT,
    image_url TEXT,
    prescription_required BOOLEAN,
    batch_id UUID,
    sku TEXT,
    batch_number TEXT,
    mrp DECIMAL(10,2),
    selling_price DECIMAL(10,2),
    stock_quantity INTEGER,
    expiry_date DATE
) LANGUAGE plpgsql AS $$
BEGIN
    RETURN QUERY
    SELECT 
        p.id, p.medicine_name, p.generic_name, p.brand_name, p.manufacturer, p.salt_composition, p.strength, p.dosage_form, p.pack_size, p.category_id, p.subcategory, p.disease_category, p.image_url, p.prescription_required,
        b.id AS batch_id, b.sku, b.batch_number, b.mrp, b.selling_price, b.stock_quantity, b.expiry_date
    FROM products p
    JOIN product_batches b ON p.id = b.product_id
    WHERE p.is_active = true 
      AND b.is_active = true
      AND b.stock_quantity > 0
      AND (
          search_query = '' 
          OR p.medicine_name ILIKE '%' || search_query || '%'
          OR p.generic_name ILIKE '%' || search_query || '%'
          OR p.brand_name ILIKE '%' || search_query || '%'
          OR p.salt_composition ILIKE '%' || search_query || '%'
          OR p.manufacturer ILIKE '%' || search_query || '%'
          OR p.subcategory ILIKE '%' || search_query || '%'
          OR p.disease_category ILIKE '%' || search_query || '%'
          OR b.sku ILIKE '%' || search_query || '%'
      );
END;
$$;
