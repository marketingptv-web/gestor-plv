-- ==========================================
-- GESTOR PLV PTV TELECOM - SUPABASE SCHEMA
-- ==========================================

-- Habilitar extensión pgcrypto para gen_random_uuid() si no está habilitada
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. users_profiles
CREATE TABLE public.users_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'gpv' CHECK (role IN ('gpv', 'responsable_canal', 'admin', 'marketing')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    avatar_url TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    last_login_at TIMESTAMPTZ
);

-- 2. plv_categories
CREATE TABLE public.plv_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    icon TEXT, -- lucide icon name
    active BOOLEAN DEFAULT true,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. plv_items
CREATE TABLE public.plv_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category_id UUID REFERENCES public.plv_categories(id) ON DELETE SET NULL,
    description TEXT,
    image_url TEXT,
    file_url TEXT,
    material_type TEXT,
    format TEXT,
    width_cm NUMERIC,
    height_cm NUMERIC,
    stock_total INTEGER DEFAULT 0,
    stock_available INTEGER DEFAULT 0,
    stock_reserved INTEGER DEFAULT 0,
    stock_sent INTEGER DEFAULT 0,
    stock_minimum INTEGER DEFAULT 5,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'out_of_stock', 'discontinued')),
    campaign_name TEXT,
    campaign_start_date DATE,
    campaign_end_date DATE,
    requires_previous_image BOOLEAN DEFAULT false,
    requires_final_image BOOLEAN DEFAULT false,
    requires_measurements BOOLEAN DEFAULT false,
    max_quantity_per_request INTEGER DEFAULT 10,
    requirements TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. stores
CREATE TABLE public.stores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    commercial_name TEXT NOT NULL,
    legal_name TEXT,
    address TEXT,
    city TEXT,
    province TEXT,
    postal_code TEXT,
    contact_name TEXT,
    contact_phone TEXT,
    contact_email TEXT,
    assigned_gpv_id UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Generador de códigos automático
CREATE OR SEQUENCE request_code_seq START 1;
CREATE OR SEQUENCE incident_code_seq START 1;

CREATE OR REPLACE FUNCTION generate_request_code() RETURNS TEXT AS $$
BEGIN
    RETURN 'PLV-' || to_char(CURRENT_DATE, 'YYYY') || '-' || lpad(nextval('request_code_seq')::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION generate_incident_code() RETURNS TEXT AS $$
BEGIN
    RETURN 'INC-' || to_char(CURRENT_DATE, 'YYYY') || '-' || lpad(nextval('incident_code_seq')::text, 4, '0');
END;
$$ LANGUAGE plpgsql;

-- 5. plv_requests
CREATE TABLE public.plv_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_code TEXT UNIQUE NOT NULL DEFAULT generate_request_code(),
    created_by UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    store_id UUID REFERENCES public.stores(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'pending_review', 'pending_info', 'approved', 'rejected', 'in_preparation', 'sent', 'pending_final_image', 'closed', 'cancelled')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    request_type TEXT CHECK (request_type IN ('new_opening', 'replacement', 'active_campaign', 'image_improvement', 'damaged_replacement', 'other')),
    reason TEXT,
    desired_delivery_date DATE,
    observations TEXT,
    rejection_reason TEXT,
    approved_by UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    closed_at TIMESTAMPTZ
);

-- 6. plv_request_items
CREATE TABLE public.plv_request_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES public.plv_requests(id) ON DELETE CASCADE,
    plv_item_id UUID REFERENCES public.plv_items(id) ON DELETE RESTRICT,
    quantity_requested INTEGER NOT NULL DEFAULT 1,
    quantity_approved INTEGER,
    notes TEXT
);

-- 7. request_images
CREATE TABLE public.request_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID REFERENCES public.plv_requests(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    image_type TEXT CHECK (image_type IN ('storefront', 'window', 'interior', 'facade', 'reference', 'final_placement', 'incident')),
    description TEXT,
    uploaded_by UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. incidents
CREATE TABLE public.incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    incident_code TEXT UNIQUE NOT NULL DEFAULT generate_incident_code(),
    created_by UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    store_id UUID REFERENCES public.stores(id) ON DELETE SET NULL,
    related_request_id UUID REFERENCES public.plv_requests(id) ON DELETE SET NULL,
    category TEXT CHECK (category IN ('damaged_material', 'shipping_error', 'missing_material', 'deteriorated', 'special_request', 'custom_adaptation', 'design_issue', 'commercial_urgency', 'other')),
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_review', 'pending_info', 'in_progress', 'resolved', 'closed', 'cancelled')),
    priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
    description TEXT NOT NULL,
    assigned_to UUID REFERENCES public.users_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    closed_at TIMESTAMPTZ
);

-- Indices
CREATE INDEX idx_plv_requests_store_id ON public.plv_requests(store_id);
CREATE INDEX idx_plv_requests_created_by ON public.plv_requests(created_by);
CREATE INDEX idx_plv_requests_status ON public.plv_requests(status);
CREATE INDEX idx_plv_items_category_id ON public.plv_items(category_id);
CREATE INDEX idx_stores_gpv_id ON public.stores(assigned_gpv_id);
CREATE INDEX idx_incidents_store_id ON public.incidents(store_id);

-- Función de actualización automática de `updated_at`
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_profiles_modtime
    BEFORE UPDATE ON public.users_profiles
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_plv_items_modtime
    BEFORE UPDATE ON public.plv_items
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_stores_modtime
    BEFORE UPDATE ON public.stores
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_plv_requests_modtime
    BEFORE UPDATE ON public.plv_requests
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_incidents_modtime
    BEFORE UPDATE ON public.incidents
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
