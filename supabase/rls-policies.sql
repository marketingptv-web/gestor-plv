-- ==========================================
-- GESTOR PLV PTV TELECOM - RLS POLICIES
-- ==========================================

-- Habilitar Row Level Security en todas las tablas
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plv_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plv_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plv_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plv_request_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.request_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.incidents ENABLE ROW LEVEL SECURITY;

-- Helper function to get user role directly from auth token metadata if possible, or query users_profiles
CREATE OR REPLACE FUNCTION public.get_user_role() 
RETURNS TEXT AS $$
DECLARE 
  user_role TEXT;
BEGIN
  -- Intentar obtener el rol de users_profiles
  SELECT role INTO user_role FROM public.users_profiles WHERE auth_user_id = auth.uid();
  RETURN COALESCE(user_role, 'gpv'); -- Por defecto GPV por seguridad
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. users_profiles
-- Todos pueden ver los perfiles activos
CREATE POLICY "Users can view active profiles" ON public.users_profiles
  FOR SELECT USING (status = 'active');
  
-- Usuarios pueden editar su propio perfil
CREATE POLICY "Users can edit own profile" ON public.users_profiles
  FOR UPDATE USING (auth_user_id = auth.uid());

-- Admin puede hacer todo
CREATE POLICY "Admin full access on profiles" ON public.users_profiles
  FOR ALL USING (public.get_user_role() = 'admin');

-- 2. plv_categories & plv_items
-- Todo el mundo puede leer el catálogo activo
CREATE POLICY "Everyone can read active categories" ON public.plv_categories
  FOR SELECT USING (active = true);
  
CREATE POLICY "Everyone can read active items" ON public.plv_items
  FOR SELECT USING (status != 'discontinued');

-- Admin y Responsable de Canal pueden editar el catálogo
CREATE POLICY "Managers can edit catalog" ON public.plv_items
  FOR ALL USING (public.get_user_role() IN ('admin', 'responsable_canal'));

-- 3. stores
-- GPVs solo pueden ver sus tiendas asignadas
CREATE POLICY "GPVs can view assigned stores" ON public.stores
  FOR SELECT USING (
    public.get_user_role() != 'gpv' OR 
    assigned_gpv_id = (SELECT id FROM public.users_profiles WHERE auth_user_id = auth.uid())
  );

-- Managers pueden ver y editar todas
CREATE POLICY "Managers full access on stores" ON public.stores
  FOR ALL USING (public.get_user_role() IN ('admin', 'responsable_canal'));

-- 4. plv_requests
-- GPVs ven y editan solo sus solicitudes
CREATE POLICY "GPVs can view and edit own requests" ON public.plv_requests
  FOR ALL USING (
    created_by = (SELECT id FROM public.users_profiles WHERE auth_user_id = auth.uid())
  );

-- Responsables y Admins ven todas
CREATE POLICY "Managers view all requests" ON public.plv_requests
  FOR SELECT USING (public.get_user_role() IN ('admin', 'responsable_canal', 'marketing'));

-- Responsables y Admins actualizan cualquier solicitud
CREATE POLICY "Managers update all requests" ON public.plv_requests
  FOR UPDATE USING (public.get_user_role() IN ('admin', 'responsable_canal'));

-- 5. plv_request_items
CREATE POLICY "Access via request policy" ON public.plv_request_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.plv_requests 
      WHERE id = plv_request_items.request_id
    )
  );

-- 6. incidents
-- GPVs ven y editan solo sus incidencias
CREATE POLICY "GPVs can view and edit own incidents" ON public.incidents
  FOR ALL USING (
    created_by = (SELECT id FROM public.users_profiles WHERE auth_user_id = auth.uid())
  );

-- Responsables y Admins ven todas
CREATE POLICY "Managers view all incidents" ON public.incidents
  FOR SELECT USING (public.get_user_role() IN ('admin', 'responsable_canal', 'marketing'));

-- Responsables y Admins actualizan incidencias
CREATE POLICY "Managers update incidents" ON public.incidents
  FOR UPDATE USING (public.get_user_role() IN ('admin', 'responsable_canal'));
