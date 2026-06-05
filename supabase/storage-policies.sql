-- ============================================================================
-- GESTOR PLV DISTRIBUCIÓN PTV — POLÍTICAS DE STORAGE (Supabase Storage)
-- ============================================================================
-- Descripción: Definición de buckets y políticas de acceso para los archivos
-- almacenados en Supabase Storage.
--
-- Buckets:
--   request-images    → Imágenes adjuntas a solicitudes PLV
--   incident-images   → Imágenes adjuntas a incidencias
--   catalog-images    → Imágenes del catálogo de artículos PLV (lectura pública)
--   catalog-files     → Archivos descargables del catálogo (PDFs, creatividades)
--   store-images      → Imágenes de los puntos de venta
--   brand-guide       → Archivos de la guía de marca
--
-- Versión: 1.0.0
-- Fecha: 2026-06-05
-- ============================================================================


-- ============================================================================
-- CREACIÓN DE BUCKETS
-- ============================================================================

-- Imágenes de solicitudes PLV (privado)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'request-images',
  'request-images',
  false,
  10485760,  -- 10MB máximo por archivo
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
ON CONFLICT (id) DO NOTHING;

-- Imágenes de incidencias (privado)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'incident-images',
  'incident-images',
  false,
  10485760,  -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
ON CONFLICT (id) DO NOTHING;

-- Imágenes del catálogo PLV (público — acceso de lectura sin autenticación)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'catalog-images',
  'catalog-images',
  true,  -- Lectura pública para mostrar imágenes del catálogo
  5242880,  -- 5MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- Archivos del catálogo (PDFs, creatividades, plantillas) — privado
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'catalog-files',
  'catalog-files',
  false,
  52428800,  -- 50MB (para PDFs y creatividades de alta resolución)
  ARRAY['application/pdf', 'image/jpeg', 'image/png', 'application/zip',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation']
)
ON CONFLICT (id) DO NOTHING;

-- Imágenes de puntos de venta (privado)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'store-images',
  'store-images',
  false,
  10485760,  -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
ON CONFLICT (id) DO NOTHING;

-- Archivos de la guía de marca (privado — solo usuarios autenticados)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'brand-guide',
  'brand-guide',
  false,
  52428800,  -- 50MB
  ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/svg+xml',
        'application/zip', 'font/ttf', 'font/otf', 'font/woff', 'font/woff2']
)
ON CONFLICT (id) DO NOTHING;


-- ============================================================================
-- POLÍTICAS DE STORAGE: request-images
-- Imágenes de solicitudes PLV
-- ============================================================================

-- SELECT: GPV ve imágenes de sus solicitudes; responsable_canal, admin y marketing ven todas
CREATE POLICY "request_images_storage_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'request-images'
    AND (
      public.get_user_role() IN ('admin', 'responsable_canal', 'marketing')
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT request_code FROM public.plv_requests
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );

-- INSERT: GPV sube fotos en sus solicitudes; responsable_canal y admin en cualquiera
CREATE POLICY "request_images_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'request-images'
    AND (
      public.get_user_role() IN ('admin', 'responsable_canal')
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT request_code FROM public.plv_requests
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );

-- UPDATE: Mismo criterio que INSERT (para reemplazar imágenes)
CREATE POLICY "request_images_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'request-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  )
  WITH CHECK (
    bucket_id = 'request-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  );

-- DELETE: GPV puede borrar sus propias imágenes; admin puede borrar cualquiera
CREATE POLICY "request_images_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'request-images'
    AND (
      public.get_user_role() = 'admin'
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT request_code FROM public.plv_requests
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );


-- ============================================================================
-- POLÍTICAS DE STORAGE: incident-images
-- Imágenes de incidencias
-- ============================================================================

-- SELECT: GPV ve imágenes de sus incidencias; responsable_canal, admin y marketing ven todas
CREATE POLICY "incident_images_storage_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'incident-images'
    AND (
      public.get_user_role() IN ('admin', 'responsable_canal', 'marketing')
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT incident_code FROM public.incidents
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );

-- INSERT: GPV sube fotos en sus incidencias; responsable_canal y admin en cualquiera
CREATE POLICY "incident_images_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'incident-images'
    AND (
      public.get_user_role() IN ('admin', 'responsable_canal')
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT incident_code FROM public.incidents
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );

-- UPDATE: Solo admin y responsable_canal
CREATE POLICY "incident_images_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'incident-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  )
  WITH CHECK (
    bucket_id = 'incident-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  );

-- DELETE: GPV puede borrar sus propias imágenes; admin puede borrar cualquiera
CREATE POLICY "incident_images_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'incident-images'
    AND (
      public.get_user_role() = 'admin'
      OR (
        public.get_user_role() = 'gpv'
        AND (storage.foldername(name))[1] IN (
          SELECT incident_code FROM public.incidents
          WHERE created_by = public.get_user_profile_id()
        )
      )
    )
  );


-- ============================================================================
-- POLÍTICAS DE STORAGE: catalog-images
-- Imágenes del catálogo (bucket público — lectura abierta)
-- ============================================================================

-- SELECT: Acceso público (el bucket es público, pero añadimos política explícita)
CREATE POLICY "catalog_images_storage_select_public"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'catalog-images');

-- INSERT: Solo admin y marketing pueden subir imágenes al catálogo
CREATE POLICY "catalog_images_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'catalog-images'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- UPDATE: Solo admin y marketing
CREATE POLICY "catalog_images_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'catalog-images'
    AND public.get_user_role() IN ('admin', 'marketing')
  )
  WITH CHECK (
    bucket_id = 'catalog-images'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- DELETE: Solo admin
CREATE POLICY "catalog_images_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'catalog-images'
    AND public.get_user_role() = 'admin'
  );


-- ============================================================================
-- POLÍTICAS DE STORAGE: catalog-files
-- Archivos del catálogo (PDFs, creatividades)
-- ============================================================================

-- SELECT: Todos los usuarios autenticados pueden descargar archivos del catálogo
CREATE POLICY "catalog_files_storage_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'catalog-files');

-- INSERT: Solo admin y marketing
CREATE POLICY "catalog_files_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'catalog-files'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- UPDATE: Solo admin y marketing
CREATE POLICY "catalog_files_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'catalog-files'
    AND public.get_user_role() IN ('admin', 'marketing')
  )
  WITH CHECK (
    bucket_id = 'catalog-files'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- DELETE: Solo admin
CREATE POLICY "catalog_files_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'catalog-files'
    AND public.get_user_role() = 'admin'
  );


-- ============================================================================
-- POLÍTICAS DE STORAGE: store-images
-- Imágenes de puntos de venta
-- ============================================================================

-- SELECT: GPV ve imágenes de sus tiendas; responsable_canal, admin y marketing ven todas
CREATE POLICY "store_images_storage_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'store-images'
    AND (
      public.get_user_role() IN ('admin', 'responsable_canal', 'marketing')
      OR public.get_user_role() = 'gpv'
      -- Nota: para store-images la validación detallada por tienda asignada
      -- se realiza a nivel de aplicación, ya que la estructura de carpetas
      -- puede no coincidir directamente con store IDs.
    )
  );

-- INSERT: GPV, responsable_canal y admin pueden subir imágenes de tiendas
CREATE POLICY "store_images_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'store-images'
    AND public.get_user_role() IN ('gpv', 'responsable_canal', 'admin')
  );

-- UPDATE: Solo admin y responsable_canal
CREATE POLICY "store_images_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'store-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  )
  WITH CHECK (
    bucket_id = 'store-images'
    AND public.get_user_role() IN ('admin', 'responsable_canal')
  );

-- DELETE: Solo admin
CREATE POLICY "store_images_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'store-images'
    AND public.get_user_role() = 'admin'
  );


-- ============================================================================
-- POLÍTICAS DE STORAGE: brand-guide
-- Archivos de la guía de marca
-- ============================================================================

-- SELECT: Todos los usuarios autenticados pueden leer la guía de marca
CREATE POLICY "brand_guide_storage_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'brand-guide');

-- INSERT: Solo admin y marketing
CREATE POLICY "brand_guide_storage_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'brand-guide'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- UPDATE: Solo admin y marketing
CREATE POLICY "brand_guide_storage_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'brand-guide'
    AND public.get_user_role() IN ('admin', 'marketing')
  )
  WITH CHECK (
    bucket_id = 'brand-guide'
    AND public.get_user_role() IN ('admin', 'marketing')
  );

-- DELETE: Solo admin
CREATE POLICY "brand_guide_storage_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'brand-guide'
    AND public.get_user_role() = 'admin'
  );


-- ============================================================================
-- FIN DE POLÍTICAS DE STORAGE
-- ============================================================================
