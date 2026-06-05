-- ============================================================================
-- GESTOR PLV DISTRIBUCIÓN PTV — DATOS DE EJEMPLO (SEED)
-- ============================================================================
-- Descripción: Datos de prueba realistas para PTV Telecom.
-- Incluye usuarios, categorías, artículos PLV, tiendas, solicitudes,
-- incidencias, movimientos de stock, configuración de notificaciones,
-- guía de marca y ajustes de la aplicación.
--
-- NOTA: Se usan UUIDs fijos para facilitar las referencias cruzadas.
--       En producción, auth_user_id se vinculará a auth.users.
--
-- Versión: 1.0.0
-- Fecha: 2026-06-05
-- ============================================================================

-- ============================================================================
-- USUARIOS (users_profiles)
-- ============================================================================

INSERT INTO public.users_profiles (id, auth_user_id, name, email, role, status) VALUES
  -- GPV: Gestores de Punto de Venta
  ('a1b2c3d4-1111-4000-a000-000000000001', NULL, 'Juan García López',         'juan.garcia@ptvtelecom.com',    'gpv',               'active'),
  ('a1b2c3d4-2222-4000-a000-000000000002', NULL, 'Ana López Martínez',        'ana.lopez@ptvtelecom.com',      'gpv',               'active'),
  ('a1b2c3d4-3333-4000-a000-000000000003', NULL, 'Carlos Martín Ruiz',        'carlos.martin@ptvtelecom.com',  'gpv',               'active'),
  -- Responsable de canal
  ('a1b2c3d4-4444-4000-a000-000000000004', NULL, 'María Fernández Torres',    'maria.fernandez@ptvtelecom.com','responsable_canal',  'active'),
  -- Admin
  ('a1b2c3d4-5555-4000-a000-000000000005', NULL, 'Admin PTV',                 'admin@ptvtelecom.com',          'admin',             'active');


-- ============================================================================
-- CATEGORÍAS PLV (plv_categories)
-- ============================================================================

INSERT INTO public.plv_categories (id, name, description, icon, active, display_order) VALUES
  ('b1000000-0001-4000-b000-000000000001', 'Cartelería',             'Carteles, pósters y material impreso de gran formato',          'image',           true, 1),
  ('b1000000-0002-4000-b000-000000000002', 'Vinilos',                'Vinilos adhesivos para escaparates, puertas y paredes',          'square',          true, 2),
  ('b1000000-0003-4000-b000-000000000003', 'Flyers',                 'Folletos informativos y promocionales',                          'file-text',       true, 3),
  ('b1000000-0004-4000-b000-000000000004', 'Dípticos',               'Dípticos y trípticos informativos',                              'book-open',       true, 4),
  ('b1000000-0005-4000-b000-000000000005', 'Displays',               'Displays de mostrador y expositores',                            'monitor',         true, 5),
  ('b1000000-0006-4000-b000-000000000006', 'Roll-up',                'Roll-ups y banners enrollables',                                 'flag',            true, 6),
  ('b1000000-0007-4000-b000-000000000007', 'Merchandising',          'Material promocional y regalos (bolígrafos, bolsas, etc.)',      'gift',            true, 7),
  ('b1000000-0008-4000-b000-000000000008', 'Material exterior',      'Material para fachada, rótulos y señalización exterior',         'building',        true, 8),
  ('b1000000-0009-4000-b000-000000000009', 'Material interior',      'Decoración interior, cenefas y material de ambientación',        'home',            true, 9),
  ('b1000000-0010-4000-b000-000000000010', 'Material digital',       'Creatividades digitales para pantallas, RRSS y WhatsApp',        'smartphone',      true, 10),
  ('b1000000-0011-4000-b000-000000000011', 'Campañas temporales',    'Kits y materiales de campañas con fecha de caducidad',           'calendar-clock',  true, 11),
  ('b1000000-0012-4000-b000-000000000012', 'Otros',                  'Material diverso no clasificado en otras categorías',            'package',         true, 99);


-- ============================================================================
-- ARTÍCULOS PLV (plv_items)
-- ============================================================================

INSERT INTO public.plv_items (
  id, name, category_id, description, material_type, format,
  width_cm, height_cm, stock_total, stock_available, stock_reserved, stock_sent, stock_minimum,
  status, campaign_name, campaign_start_date, campaign_end_date,
  requires_previous_image, requires_final_image, requires_measurements, max_quantity_per_request, requirements
) VALUES
  -- 1. Vinilo escaparate PTV Telecom
  (
    'c1000000-0001-4000-c000-000000000001',
    'Vinilo escaparate PTV Telecom',
    'b1000000-0002-4000-b000-000000000002', -- Vinilos
    'Vinilo de corte para escaparate con logotipo PTV Telecom y servicios destacados. Incluye fibra, móvil y TV.',
    'Vinilo adhesivo microperforado', 'Personalizado',
    NULL, NULL, 50, 42, 5, 3, 10,
    'active', NULL, NULL, NULL,
    true, false, true, 2,
    'Se requiere foto del escaparate actual y medidas exactas (ancho x alto) en centímetros. El vinilo se fabrica a medida.'
  ),
  -- 2. Cartel fibra + móvil
  (
    'c1000000-0002-4000-c000-000000000002',
    'Cartel oferta fibra + móvil',
    'b1000000-0001-4000-b000-000000000001', -- Cartelería
    'Cartel A2 plastificado con la oferta combinada de fibra 600Mb + línea móvil 30GB.',
    'Cartón plastificado', 'A2',
    42.0, 59.4, 200, 168, 12, 20, 25,
    'active', NULL, NULL, NULL,
    false, false, false, 10, NULL
  ),
  -- 3. Flyer servicios PTV
  (
    'c1000000-0003-4000-c000-000000000003',
    'Flyer servicios PTV Telecom',
    'b1000000-0003-4000-b000-000000000003', -- Flyers
    'Flyer A5 a todo color con resumen de servicios PTV: fibra, móvil, TV y fijo. Papel estucado 170g.',
    'Papel estucado 170g', 'A5',
    14.8, 21.0, 5000, 4200, 300, 500, 500,
    'active', NULL, NULL, NULL,
    false, false, false, 200, NULL
  ),
  -- 4. Roll-up corporativo PTV
  (
    'c1000000-0004-4000-c000-000000000004',
    'Roll-up corporativo PTV Telecom',
    'b1000000-0006-4000-b000-000000000006', -- Roll-up
    'Roll-up de 85x200cm con imagen corporativa PTV Telecom. Incluye estructura de aluminio y bolsa de transporte.',
    'Lona impresa + estructura aluminio', '85x200cm',
    85.0, 200.0, 30, 22, 3, 5, 5,
    'active', NULL, NULL, NULL,
    false, false, false, 2,
    'Se envía montado con bolsa de transporte. Devolver estructura si se reemplaza.'
  ),
  -- 5. Display mostrador PTV
  (
    'c1000000-0005-4000-c000-000000000005',
    'Display mostrador PTV Telecom',
    'b1000000-0005-4000-b000-000000000005', -- Displays
    'Display de sobremesa en PVC rígido con información de tarifas actualizadas. Formato A4 vertical con peana.',
    'PVC rígido 3mm', 'A4 vertical con peana',
    21.0, 29.7, 75, 58, 7, 10, 10,
    'active', NULL, NULL, NULL,
    false, false, false, 3, NULL
  ),
  -- 6. Cartel Zapi TV
  (
    'c1000000-0006-4000-c000-000000000006',
    'Cartel Zapi TV — Nueva plataforma',
    'b1000000-0001-4000-b000-000000000001', -- Cartelería
    'Cartel A1 para campaña de lanzamiento de Zapi TV, la plataforma de TV de PTV Telecom.',
    'Cartón compacto 350g', 'A1',
    59.4, 84.1, 150, 130, 8, 12, 20,
    'active', 'Zapi TV 2026', '2026-01-15', '2026-12-31',
    false, false, false, 5, NULL
  ),
  -- 7. Kit campaña verano 2026
  (
    'c1000000-0007-4000-c000-000000000007',
    'Kit campaña verano 2026',
    'b1000000-0011-4000-b000-000000000011', -- Campañas temporales
    'Kit completo de campaña de verano: incluye 2 carteles A2, 1 display mostrador, vinilo pequeño y 50 flyers. Temática playera PTV.',
    'Mixto (cartón, vinilo, papel)', 'Kit completo',
    NULL, NULL, 40, 28, 6, 6, 8,
    'active', 'Verano PTV 2026', '2026-06-01', '2026-09-30',
    false, true, false, 1,
    'Kit limitado. Se requiere foto de la colocación completa una vez instalado.'
  ),
  -- 8. Creatividad digital WhatsApp
  (
    'c1000000-0008-4000-c000-000000000008',
    'Creatividad digital canal WhatsApp',
    'b1000000-0010-4000-b000-000000000010', -- Material digital
    'Imagen optimizada para envío por WhatsApp con oferta del mes. Formato JPG 1080x1920px.',
    'Digital (JPG)', '1080x1920px',
    NULL, NULL, 0, 0, 0, 0, 0,
    'active', NULL, NULL, NULL,
    false, false, false, 1,
    'Material digital sin stock físico. Se descarga directamente desde la plataforma.'
  ),
  -- 9. Adhesivo puerta PTV
  (
    'c1000000-0009-4000-c000-000000000009',
    'Adhesivo puerta "Punto de venta autorizado PTV"',
    'b1000000-0008-4000-b000-000000000008', -- Material exterior
    'Adhesivo circular de 20cm de diámetro para puerta de entrada. Logo PTV + texto "Punto de venta autorizado".',
    'Vinilo adhesivo exterior', 'Circular 20cm',
    20.0, 20.0, 100, 85, 5, 10, 15,
    'active', NULL, NULL, NULL,
    true, false, false, 3,
    'Adjuntar foto de la puerta para verificar superficie adecuada (cristal o superficie lisa).'
  ),
  -- 10. Pack bienvenida distribuidor
  (
    'c1000000-0010-4000-c000-000000000010',
    'Pack bienvenida nuevo distribuidor',
    'b1000000-0007-4000-b000-000000000007', -- Merchandising
    'Pack de bienvenida para nuevos distribuidores PTV: incluye camiseta, bolígrafo, lanyard, bolsa de tela y tarjeta de bienvenida.',
    'Mixto (textil, plástico, cartón)', 'Pack completo',
    NULL, NULL, 25, 18, 3, 4, 5,
    'active', NULL, NULL, NULL,
    false, true, false, 1,
    'Se requiere foto con el distribuidor mostrando el pack una vez recibido. Pack limitado a nuevas aperturas.'
  );


-- ============================================================================
-- TIENDAS / PUNTOS DE VENTA (stores)
-- ============================================================================

INSERT INTO public.stores (
  id, commercial_name, legal_name, address, city, province, postal_code,
  contact_name, contact_phone, contact_email, assigned_gpv_id, status, notes
) VALUES
  (
    'd1000000-0001-4000-d000-000000000001',
    'Telefonía García',
    'Telefonía García S.L.',
    'Calle Colón 45, bajo',
    'Valencia', 'Valencia', '46004',
    'Roberto García Sánchez', '+34 961 234 567', 'info@telefoniagarcia.es',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García
    'active',
    'Tienda céntrica con gran escaparate. Buen punto de visibilidad.'
  ),
  (
    'd1000000-0002-4000-d000-000000000002',
    'Comunicaciones del Sur',
    'Comunicaciones del Sur S.L.U.',
    'Avenida de la Constitución 12',
    'Sevilla', 'Sevilla', '41001',
    'Laura Romero Díaz', '+34 954 987 654', 'contacto@comsur.es',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'active',
    'Zona de alto tráfico peatonal. Dos escaparates.'
  ),
  (
    'd1000000-0003-4000-d000-000000000003',
    'TeleMadrid Store',
    'Distribuciones Telecom Madrid S.A.',
    'Gran Vía 78, planta baja',
    'Madrid', 'Madrid', '28013',
    'Javier Moreno López', '+34 915 555 123', 'jmoreno@telemadridstore.com',
    'a1b2c3d4-3333-4000-a000-000000000003', -- Carlos Martín
    'active',
    'Tienda premium en Gran Vía. Requiere materiales de alta calidad.'
  ),
  (
    'd1000000-0004-4000-d000-000000000004',
    'Conecta Barcelona',
    'Conecta BCN Telecom S.L.',
    'Rambla de Catalunya 33',
    'Barcelona', 'Barcelona', '08007',
    'Marta Puig Soler', '+34 933 456 789', 'marta@conectabcn.com',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García (segunda tienda)
    'active',
    'Tienda en zona turística. Material bilingüe recomendado.'
  ),
  (
    'd1000000-0005-4000-d000-000000000005',
    'Telecom Norte',
    'Telecom Norte Distribuciones S.L.',
    'Alameda de Mazarredo 15',
    'Bilbao', 'Vizcaya', '48001',
    'Iñaki Etxebarría Goikoetxea', '+34 944 112 233', 'inaki@telecomnorte.eus',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López (segunda tienda)
    'active',
    'Tienda con zona de demostración. Espacio amplio para roll-ups.'
  );


-- ============================================================================
-- SOLICITUDES PLV (plv_requests)
-- Se insertan con request_code explícito para evitar dependencia del trigger
-- ============================================================================

INSERT INTO public.plv_requests (
  id, request_code, created_by, store_id, status, priority,
  request_type, reason, desired_delivery_date, observations,
  rejection_reason, approved_by, approved_at, created_at, updated_at, closed_at
) VALUES
  -- 1. Borrador (draft) — Juan García para Telefonía García
  (
    'e1000000-0001-4000-e000-000000000001',
    'PLV-2026-0001',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García
    'd1000000-0001-4000-d000-000000000001', -- Telefonía García
    'draft', 'medium',
    'replacement', 'Material actual deteriorado por el sol en escaparate',
    '2026-06-20', 'El vinilo actual tiene burbujas y decoloración. Adjunto foto.',
    NULL, NULL, NULL,
    '2026-06-03 09:15:00+02', '2026-06-03 09:15:00+02', NULL
  ),
  -- 2. Pendiente de revisión (pending_review) — Ana López para Comunicaciones del Sur
  (
    'e1000000-0002-4000-e000-000000000002',
    'PLV-2026-0002',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'd1000000-0002-4000-d000-000000000002', -- Comunicaciones del Sur
    'pending_review', 'high',
    'active_campaign', 'Campaña Zapi TV — Necesita material urgente',
    '2026-06-12', 'La tienda está en zona de alta competencia. Necesitamos visibilidad urgente de Zapi TV.',
    NULL, NULL, NULL,
    '2026-06-02 14:30:00+02', '2026-06-02 14:30:00+02', NULL
  ),
  -- 3. Aprobada — Carlos Martín para TeleMadrid Store
  (
    'e1000000-0003-4000-e000-000000000003',
    'PLV-2026-0003',
    'a1b2c3d4-3333-4000-a000-000000000003', -- Carlos Martín
    'd1000000-0003-4000-d000-000000000003', -- TeleMadrid Store
    'approved', 'high',
    'new_opening', 'Reapertura tras reforma completa de la tienda',
    '2026-06-10', 'Tienda reformada completamente. Necesita dotación completa de PLV.',
    NULL,
    'a1b2c3d4-4444-4000-a000-000000000004', -- Aprobada por María Fernández
    '2026-05-30 16:45:00+02',
    '2026-05-28 10:00:00+02', '2026-05-30 16:45:00+02', NULL
  ),
  -- 4. Rechazada — Juan García para Conecta Barcelona
  (
    'e1000000-0004-4000-e000-000000000004',
    'PLV-2026-0004',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García
    'd1000000-0004-4000-d000-000000000004', -- Conecta Barcelona
    'rejected', 'low',
    'image_improvement', 'Quiere mejorar la imagen del punto de venta',
    '2026-06-30', 'Solicita roll-up y display adicionales.',
    'La tienda recibió material nuevo hace menos de 3 meses. Solicitar de nuevo pasado el periodo mínimo.',
    'a1b2c3d4-4444-4000-a000-000000000004', -- Rechazada por María Fernández
    '2026-06-01 11:20:00+02',
    '2026-05-25 08:45:00+02', '2026-06-01 11:20:00+02', NULL
  ),
  -- 5. Enviada (sent) — Ana López para Telecom Norte
  (
    'e1000000-0005-4000-e000-000000000005',
    'PLV-2026-0005',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'd1000000-0005-4000-d000-000000000005', -- Telecom Norte
    'sent', 'medium',
    'replacement', 'Reposición de material de temporada',
    '2026-06-05', 'Enviar por mensajería urgente.',
    NULL,
    'a1b2c3d4-4444-4000-a000-000000000004',
    '2026-05-20 09:00:00+02',
    '2026-05-18 11:30:00+02', '2026-05-28 14:00:00+02', NULL
  ),
  -- 6. Pendiente de foto final (pending_final_image) — Carlos Martín
  (
    'e1000000-0006-4000-e000-000000000006',
    'PLV-2026-0006',
    'a1b2c3d4-3333-4000-a000-000000000003', -- Carlos Martín
    'd1000000-0003-4000-d000-000000000003', -- TeleMadrid Store
    'pending_final_image', 'medium',
    'active_campaign', 'Kit verano 2026 para TeleMadrid Store',
    '2026-06-08', 'Material de campaña de verano. Pendiente foto de colocación.',
    NULL,
    'a1b2c3d4-4444-4000-a000-000000000004',
    '2026-05-26 10:30:00+02',
    '2026-05-22 16:00:00+02', '2026-06-04 09:00:00+02', NULL
  ),
  -- 7. Cerrada — Juan García
  (
    'e1000000-0007-4000-e000-000000000007',
    'PLV-2026-0007',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García
    'd1000000-0001-4000-d000-000000000001', -- Telefonía García
    'closed', 'medium',
    'replacement', 'Reposición de flyers agotados',
    '2026-05-15', NULL,
    NULL,
    'a1b2c3d4-4444-4000-a000-000000000004',
    '2026-05-08 14:00:00+02',
    '2026-05-05 10:00:00+02', '2026-05-20 12:00:00+02', '2026-05-20 12:00:00+02'
  ),
  -- 8. Pendiente de información (pending_info) — Ana López
  (
    'e1000000-0008-4000-e000-000000000008',
    'PLV-2026-0008',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'd1000000-0002-4000-d000-000000000002', -- Comunicaciones del Sur
    'pending_info', 'medium',
    'damaged_replacement', 'Vinilo de escaparate dañado por acto vandálico',
    '2026-06-18', 'El vinilo fue rayado. Necesito reposición.',
    NULL, NULL, NULL,
    '2026-06-04 08:00:00+02', '2026-06-05 10:00:00+02', NULL
  );


-- ============================================================================
-- LÍNEAS DE SOLICITUD (plv_request_items)
-- ============================================================================

INSERT INTO public.plv_request_items (id, request_id, plv_item_id, quantity_requested, quantity_approved, notes) VALUES
  -- Solicitud 1 (draft) — vinilo escaparate
  ('f1000000-0001-4000-f000-000000000001', 'e1000000-0001-4000-e000-000000000001', 'c1000000-0001-4000-c000-000000000001', 1, NULL, 'Medidas: 180cm x 120cm'),

  -- Solicitud 2 (pending_review) — cartel Zapi TV + display
  ('f1000000-0002-4000-f000-000000000002', 'e1000000-0002-4000-e000-000000000002', 'c1000000-0006-4000-c000-000000000006', 3, NULL, 'Para los dos escaparates y el interior'),
  ('f1000000-0003-4000-f000-000000000003', 'e1000000-0002-4000-e000-000000000002', 'c1000000-0005-4000-c000-000000000005', 1, NULL, 'Display para mostrador principal'),

  -- Solicitud 3 (approved) — dotación completa
  ('f1000000-0004-4000-f000-000000000004', 'e1000000-0003-4000-e000-000000000003', 'c1000000-0001-4000-c000-000000000001', 2, 2, 'Escaparate frontal y lateral'),
  ('f1000000-0005-4000-f000-000000000005', 'e1000000-0003-4000-e000-000000000003', 'c1000000-0002-4000-c000-000000000002', 5, 5, NULL),
  ('f1000000-0006-4000-f000-000000000006', 'e1000000-0003-4000-e000-000000000003', 'c1000000-0004-4000-c000-000000000004', 1, 1, NULL),
  ('f1000000-0007-4000-f000-000000000007', 'e1000000-0003-4000-e000-000000000003', 'c1000000-0005-4000-c000-000000000005', 2, 2, NULL),
  ('f1000000-0008-4000-f000-000000000008', 'e1000000-0003-4000-e000-000000000003', 'c1000000-0003-4000-c000-000000000003', 100, 100, NULL),

  -- Solicitud 4 (rejected) — roll-up y display
  ('f1000000-0009-4000-f000-000000000009', 'e1000000-0004-4000-e000-000000000004', 'c1000000-0004-4000-c000-000000000004', 1, 0, NULL),
  ('f1000000-0010-4000-f000-000000000010', 'e1000000-0004-4000-e000-000000000004', 'c1000000-0005-4000-c000-000000000005', 1, 0, NULL),

  -- Solicitud 5 (sent) — reposición
  ('f1000000-0011-4000-f000-000000000011', 'e1000000-0005-4000-e000-000000000005', 'c1000000-0002-4000-c000-000000000002', 3, 3, NULL),
  ('f1000000-0012-4000-f000-000000000012', 'e1000000-0005-4000-e000-000000000005', 'c1000000-0003-4000-c000-000000000003', 50, 50, NULL),

  -- Solicitud 6 (pending_final_image) — kit verano
  ('f1000000-0013-4000-f000-000000000013', 'e1000000-0006-4000-e000-000000000006', 'c1000000-0007-4000-c000-000000000007', 1, 1, 'Kit completo de verano'),

  -- Solicitud 7 (closed) — flyers
  ('f1000000-0014-4000-f000-000000000014', 'e1000000-0007-4000-e000-000000000007', 'c1000000-0003-4000-c000-000000000003', 200, 200, NULL),

  -- Solicitud 8 (pending_info) — vinilo dañado
  ('f1000000-0015-4000-f000-000000000015', 'e1000000-0008-4000-e000-000000000008', 'c1000000-0001-4000-c000-000000000001', 1, NULL, 'Falta confirmar medidas del escaparate');


-- ============================================================================
-- IMÁGENES DE SOLICITUDES (request_images)
-- ============================================================================

INSERT INTO public.request_images (id, request_id, image_url, image_type, description, uploaded_by) VALUES
  -- Solicitud 1: foto del vinilo deteriorado
  ('f2000000-0001-4000-f200-000000000001', 'e1000000-0001-4000-e000-000000000001',
    '/storage/request-images/plv-2026-0001/escaparate-actual.jpg', 'storefront',
    'Estado actual del vinilo de escaparate con burbujas y decoloración',
    'a1b2c3d4-1111-4000-a000-000000000001'),

  -- Solicitud 3: fotos de la reforma
  ('f2000000-0002-4000-f200-000000000002', 'e1000000-0003-4000-e000-000000000003',
    '/storage/request-images/plv-2026-0003/fachada-reformada.jpg', 'facade',
    'Fachada de la tienda tras la reforma',
    'a1b2c3d4-3333-4000-a000-000000000003'),
  ('f2000000-0003-4000-f200-000000000003', 'e1000000-0003-4000-e000-000000000003',
    '/storage/request-images/plv-2026-0003/interior-nuevo.jpg', 'interior',
    'Interior reformado — zona de exposición',
    'a1b2c3d4-3333-4000-a000-000000000003'),

  -- Solicitud 8: foto del daño
  ('f2000000-0004-4000-f200-000000000004', 'e1000000-0008-4000-e000-000000000008',
    '/storage/request-images/plv-2026-0008/vinilo-danado.jpg', 'storefront',
    'Vinilo de escaparate rayado por vandalismo',
    'a1b2c3d4-2222-4000-a000-000000000002');


-- ============================================================================
-- COMENTARIOS DE SOLICITUDES (request_comments)
-- ============================================================================

INSERT INTO public.request_comments (id, request_id, user_id, comment, visibility, created_at) VALUES
  -- Solicitud 2: intercambio de comentarios
  ('f3000000-0001-4000-f300-000000000001', 'e1000000-0002-4000-e000-000000000002',
    'a1b2c3d4-2222-4000-a000-000000000002',
    'Necesitamos este material con urgencia. La competencia ha colocado publicidad agresiva en la zona.',
    'public', '2026-06-02 14:35:00+02'),
  ('f3000000-0002-4000-f300-000000000002', 'e1000000-0002-4000-e000-000000000002',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Revisando disponibilidad de stock para envío prioritario.',
    'public', '2026-06-03 09:00:00+02'),
  -- Comentario interno sobre solicitud 4 (rechazada)
  ('f3000000-0003-4000-f300-000000000003', 'e1000000-0004-4000-e000-000000000004',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Rechazada: la tienda recibió material completo en marzo. Periodo mínimo entre reposiciones: 6 meses.',
    'internal', '2026-06-01 11:25:00+02'),
  -- Solicitud 8: petición de información
  ('f3000000-0004-4000-f300-000000000004', 'e1000000-0008-4000-e000-000000000008',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Necesitamos las medidas exactas del escaparate y una foto más detallada del daño. ¿Cuándo ocurrió?',
    'public', '2026-06-05 10:00:00+02');


-- ============================================================================
-- HISTORIAL DE SOLICITUDES (request_history)
-- ============================================================================

INSERT INTO public.request_history (id, request_id, user_id, action, old_value, new_value, details, created_at) VALUES
  -- Solicitud 3: ciclo completo
  ('f4000000-0001-4000-f400-000000000001', 'e1000000-0003-4000-e000-000000000003',
    'a1b2c3d4-3333-4000-a000-000000000003', 'status_change', 'draft', 'pending_review',
    'Solicitud enviada para revisión', '2026-05-28 10:05:00+02'),
  ('f4000000-0002-4000-f400-000000000002', 'e1000000-0003-4000-e000-000000000003',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'pending_review', 'approved',
    'Aprobada — dotación completa para reapertura', '2026-05-30 16:45:00+02'),

  -- Solicitud 4: rechazo
  ('f4000000-0003-4000-f400-000000000003', 'e1000000-0004-4000-e000-000000000004',
    'a1b2c3d4-1111-4000-a000-000000000001', 'status_change', 'draft', 'pending_review',
    'Solicitud enviada para revisión', '2026-05-25 08:50:00+02'),
  ('f4000000-0004-4000-f400-000000000004', 'e1000000-0004-4000-e000-000000000004',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'pending_review', 'rejected',
    'Rechazada — periodo mínimo no cumplido', '2026-06-01 11:20:00+02'),

  -- Solicitud 5: aprobación y envío
  ('f4000000-0005-4000-f400-000000000005', 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'pending_review', 'approved',
    'Aprobada', '2026-05-20 09:00:00+02'),
  ('f4000000-0006-4000-f400-000000000006', 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'approved', 'in_preparation',
    'Material en preparación', '2026-05-22 10:00:00+02'),
  ('f4000000-0007-4000-f400-000000000007', 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'in_preparation', 'sent',
    'Enviado por SEUR — tracking: 1234567890', '2026-05-28 14:00:00+02'),

  -- Solicitud 7: ciclo completo cerrado
  ('f4000000-0008-4000-f400-000000000008', 'e1000000-0007-4000-e000-000000000007',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'sent', 'closed',
    'Material recibido y confirmado por el GPV', '2026-05-20 12:00:00+02'),

  -- Solicitud 8: cambio a pending_info
  ('f4000000-0009-4000-f400-000000000009', 'e1000000-0008-4000-e000-000000000008',
    'a1b2c3d4-4444-4000-a000-000000000004', 'status_change', 'pending_review', 'pending_info',
    'Se requiere más información: medidas y fotos detalladas', '2026-06-05 10:00:00+02');


-- ============================================================================
-- INCIDENCIAS (incidents)
-- ============================================================================

INSERT INTO public.incidents (
  id, incident_code, created_by, store_id, related_request_id,
  category, status, priority, description, assigned_to,
  created_at, updated_at, closed_at
) VALUES
  -- 1. Material dañado en transporte
  (
    'g1000000-0001-4000-g000-000000000001',
    'INC-2026-0001',
    'a1b2c3d4-3333-4000-a000-000000000003', -- Carlos Martín
    'd1000000-0003-4000-d000-000000000003', -- TeleMadrid Store
    'e1000000-0003-4000-e000-000000000003', -- Relacionada con solicitud 3
    'damaged_material', 'in_progress', 'high',
    'El roll-up corporativo llegó con la estructura doblada y la lona rasgada en la parte inferior. No se puede utilizar.',
    'a1b2c3d4-4444-4000-a000-000000000004', -- Asignada a María
    '2026-06-01 10:00:00+02', '2026-06-03 14:00:00+02', NULL
  ),
  -- 2. Error de envío
  (
    'g1000000-0002-4000-g000-000000000002',
    'INC-2026-0002',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'd1000000-0005-4000-d000-000000000005', -- Telecom Norte
    'e1000000-0005-4000-e000-000000000005', -- Relacionada con solicitud 5
    'shipping_error', 'resolved', 'medium',
    'Se recibieron 30 flyers en lugar de los 50 solicitados y aprobados. Faltan 20 flyers en el envío.',
    'a1b2c3d4-4444-4000-a000-000000000004',
    '2026-05-29 09:00:00+02', '2026-06-02 16:00:00+02', '2026-06-02 16:00:00+02'
  ),
  -- 3. Material deteriorado
  (
    'g1000000-0003-4000-g000-000000000003',
    'INC-2026-0003',
    'a1b2c3d4-1111-4000-a000-000000000001', -- Juan García
    'd1000000-0001-4000-d000-000000000001', -- Telefonía García
    NULL, -- Sin solicitud relacionada
    'deteriorated', 'open', 'low',
    'El display de mostrador tiene los colores desvanecidos por exposición solar directa. Lleva 8 meses instalado.',
    NULL, -- Sin asignar
    '2026-06-04 15:30:00+02', '2026-06-04 15:30:00+02', NULL
  ),
  -- 4. Urgencia comercial
  (
    'g1000000-0004-4000-g000-000000000004',
    'INC-2026-0004',
    'a1b2c3d4-2222-4000-a000-000000000002', -- Ana López
    'd1000000-0002-4000-d000-000000000002', -- Comunicaciones del Sur
    NULL,
    'commercial_urgency', 'in_review', 'high',
    'Competidor ha abierto tienda enfrente. Necesitamos material extra de impacto visual (banderolas, vinilo grande) de forma urgente.',
    'a1b2c3d4-4444-4000-a000-000000000004',
    '2026-06-05 08:00:00+02', '2026-06-05 10:30:00+02', NULL
  );


-- ============================================================================
-- IMÁGENES DE INCIDENCIAS (incident_images)
-- ============================================================================

INSERT INTO public.incident_images (id, incident_id, image_url, image_type, description, uploaded_by) VALUES
  ('g2000000-0001-4000-g200-000000000001', 'g1000000-0001-4000-g000-000000000001',
    '/storage/incident-images/inc-2026-0001/rollup-danado-01.jpg', 'damaged_material',
    'Roll-up con estructura doblada', 'a1b2c3d4-3333-4000-a000-000000000003'),
  ('g2000000-0002-4000-g200-000000000002', 'g1000000-0001-4000-g000-000000000001',
    '/storage/incident-images/inc-2026-0001/rollup-danado-02.jpg', 'damaged_material',
    'Detalle de la lona rasgada en la parte inferior', 'a1b2c3d4-3333-4000-a000-000000000003'),
  ('g2000000-0003-4000-g200-000000000003', 'g1000000-0003-4000-g000-000000000003',
    '/storage/incident-images/inc-2026-0003/display-decolorado.jpg', 'damaged_material',
    'Display con colores desvanecidos por el sol', 'a1b2c3d4-1111-4000-a000-000000000001');


-- ============================================================================
-- COMENTARIOS DE INCIDENCIAS (incident_comments)
-- ============================================================================

INSERT INTO public.incident_comments (id, incident_id, user_id, comment, visibility, created_at) VALUES
  ('g3000000-0001-4000-g300-000000000001', 'g1000000-0001-4000-g000-000000000001',
    'a1b2c3d4-3333-4000-a000-000000000003',
    'El paquete llegó con la caja aplastada. Claramente un problema del transporte.',
    'public', '2026-06-01 10:05:00+02'),
  ('g3000000-0002-4000-g300-000000000002', 'g1000000-0001-4000-g000-000000000001',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Tramitando reclamación con la empresa de transporte. Enviamos roll-up de reposición.',
    'public', '2026-06-03 14:00:00+02'),
  ('g3000000-0003-4000-g300-000000000003', 'g1000000-0002-4000-g000-000000000002',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Confirmado el faltante. Se envían los 20 flyers restantes por mensajería exprés.',
    'public', '2026-06-02 16:00:00+02'),
  ('g3000000-0004-4000-g300-000000000004', 'g1000000-0004-4000-g000-000000000004',
    'a1b2c3d4-4444-4000-a000-000000000004',
    'Evaluando opciones. Consultando con marketing la posibilidad de material especial.',
    'internal', '2026-06-05 10:30:00+02');


-- ============================================================================
-- MOVIMIENTOS DE STOCK (stock_movements) — Carga inicial
-- ============================================================================

INSERT INTO public.stock_movements (id, plv_item_id, movement_type, quantity, related_request_id, user_id, reason, created_at) VALUES
  -- Carga inicial de stock para cada artículo
  ('h1000000-0001-4000-h000-000000000001', 'c1000000-0001-4000-c000-000000000001', 'initial', 50, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Vinilo escaparate', '2026-01-15 08:00:00+02'),
  ('h1000000-0002-4000-h000-000000000002', 'c1000000-0002-4000-c000-000000000002', 'initial', 200, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Cartel fibra + móvil', '2026-01-15 08:00:00+02'),
  ('h1000000-0003-4000-h000-000000000003', 'c1000000-0003-4000-c000-000000000003', 'initial', 5000, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Flyer servicios PTV', '2026-01-15 08:00:00+02'),
  ('h1000000-0004-4000-h000-000000000004', 'c1000000-0004-4000-c000-000000000004', 'initial', 30, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Roll-up corporativo', '2026-01-15 08:00:00+02'),
  ('h1000000-0005-4000-h000-000000000005', 'c1000000-0005-4000-c000-000000000005', 'initial', 75, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Display mostrador', '2026-01-15 08:00:00+02'),
  ('h1000000-0006-4000-h000-000000000006', 'c1000000-0006-4000-c000-000000000006', 'initial', 150, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Cartel Zapi TV', '2026-01-15 08:00:00+02'),
  ('h1000000-0007-4000-h000-000000000007', 'c1000000-0007-4000-c000-000000000007', 'initial', 40, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Kit campaña verano', '2026-03-01 08:00:00+02'),
  ('h1000000-0008-4000-h000-000000000008', 'c1000000-0009-4000-c000-000000000009', 'initial', 100, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Adhesivo puerta', '2026-01-15 08:00:00+02'),
  ('h1000000-0009-4000-h000-000000000009', 'c1000000-0010-4000-c000-000000000010', 'initial', 25, NULL,
    'a1b2c3d4-5555-4000-a000-000000000005', 'Carga inicial de inventario — Pack bienvenida', '2026-01-15 08:00:00+02'),

  -- Movimientos de reserva y envío para solicitudes aprobadas/enviadas
  ('h1000000-0010-4000-h000-000000000010', 'c1000000-0002-4000-c000-000000000002', 'reservation', -3, 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Reserva para solicitud PLV-2026-0005', '2026-05-20 09:05:00+02'),
  ('h1000000-0011-4000-h000-000000000011', 'c1000000-0003-4000-c000-000000000003', 'reservation', -50, 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Reserva para solicitud PLV-2026-0005', '2026-05-20 09:05:00+02'),
  ('h1000000-0012-4000-h000-000000000012', 'c1000000-0002-4000-c000-000000000002', 'shipment', -3, 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Envío solicitud PLV-2026-0005 — SEUR', '2026-05-28 14:00:00+02'),
  ('h1000000-0013-4000-h000-000000000013', 'c1000000-0003-4000-c000-000000000003', 'shipment', -50, 'e1000000-0005-4000-e000-000000000005',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Envío solicitud PLV-2026-0005 — SEUR', '2026-05-28 14:00:00+02'),

  -- Envío de flyers para solicitud 7 (cerrada)
  ('h1000000-0014-4000-h000-000000000014', 'c1000000-0003-4000-c000-000000000003', 'shipment', -200, 'e1000000-0007-4000-e000-000000000007',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Envío solicitud PLV-2026-0007', '2026-05-12 10:00:00+02'),

  -- Envío kit verano para solicitud 6
  ('h1000000-0015-4000-h000-000000000015', 'c1000000-0007-4000-c000-000000000007', 'shipment', -1, 'e1000000-0006-4000-e000-000000000006',
    'a1b2c3d4-4444-4000-a000-000000000004', 'Envío kit verano — solicitud PLV-2026-0006', '2026-06-02 12:00:00+02');


-- ============================================================================
-- CONFIGURACIÓN DE NOTIFICACIONES (notification_settings)
-- ============================================================================

INSERT INTO public.notification_settings (id, notification_type, recipients, active) VALUES
  ('n1000000-0001-4000-n000-000000000001', 'request_created',      ARRAY['responsable_canal', 'admin'], true),
  ('n1000000-0002-4000-n000-000000000002', 'request_approved',     ARRAY['gpv', 'admin'],               true),
  ('n1000000-0003-4000-n000-000000000003', 'request_rejected',     ARRAY['gpv'],                        true),
  ('n1000000-0004-4000-n000-000000000004', 'request_info_needed',  ARRAY['gpv'],                        true),
  ('n1000000-0005-4000-n000-000000000005', 'comment_added',        ARRAY['gpv', 'responsable_canal'],   true),
  ('n1000000-0006-4000-n000-000000000006', 'status_changed',       ARRAY['gpv', 'responsable_canal'],   true),
  ('n1000000-0007-4000-n000-000000000007', 'incident_created',     ARRAY['responsable_canal', 'admin'], true),
  ('n1000000-0008-4000-n000-000000000008', 'incident_resolved',    ARRAY['gpv', 'admin'],               true),
  ('n1000000-0009-4000-n000-000000000009', 'low_stock',            ARRAY['admin', 'marketing'],         true),
  ('n1000000-0010-4000-n000-000000000010', 'request_stale',        ARRAY['responsable_canal', 'admin'], true);


-- ============================================================================
-- GUÍA DE MARCA (brand_guide_content)
-- ============================================================================

INSERT INTO public.brand_guide_content (id, section_title, content, display_order, active) VALUES
  (
    'p1000000-0001-4000-p000-000000000001',
    'Identidad visual PTV Telecom',
    '## Identidad visual PTV Telecom

### Logotipo
El logotipo de PTV Telecom es el elemento principal de nuestra identidad visual. Debe utilizarse siempre en su versión oficial, sin modificaciones de color, proporción o disposición.

### Versiones del logotipo
- **Principal**: Logo completo a color sobre fondo blanco
- **Negativo**: Logo blanco sobre fondo oscuro (azul corporativo)
- **Monocromo**: Para aplicaciones en blanco y negro

### Zona de respeto
Se debe mantener siempre un espacio mínimo alrededor del logotipo equivalente a la altura de la letra "P" del logo.

### Tamaño mínimo
- Impreso: 25mm de ancho
- Digital: 120px de ancho',
    1, true
  ),
  (
    'p1000000-0002-4000-p000-000000000002',
    'Colores corporativos',
    '## Colores corporativos

### Colores principales
| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| Azul PTV | #0052CC | rgb(0, 82, 204) | Color principal, fondos, CTAs |
| Blanco | #FFFFFF | rgb(255, 255, 255) | Fondos, texto sobre azul |
| Gris oscuro | #1A1A2E | rgb(26, 26, 46) | Textos principales |

### Colores secundarios
| Color | Hex | RGB | Uso |
|-------|-----|-----|-----|
| Verde éxito | #00B894 | rgb(0, 184, 148) | Confirmaciones, precios, ofertas |
| Naranja acento | #FF6B35 | rgb(255, 107, 53) | Llamadas a la acción, urgencia |
| Gris claro | #F5F5F7 | rgb(245, 245, 247) | Fondos secundarios |

### Reglas de uso
- El azul PTV debe ser siempre el color dominante en cualquier pieza
- No usar más de 3 colores por pieza publicitaria
- Los textos de precio siempre en verde éxito o naranja acento',
    2, true
  ),
  (
    'p1000000-0003-4000-p000-000000000003',
    'Tipografía',
    '## Tipografía

### Familia tipográfica principal
**Inter** — Usada en toda la comunicación digital y material impreso.

### Jerarquía tipográfica
| Nivel | Peso | Tamaño | Uso |
|-------|------|--------|-----|
| H1 | Bold (700) | 32-48px | Títulos principales, ofertas |
| H2 | SemiBold (600) | 24-32px | Subtítulos, secciones |
| H3 | Medium (500) | 18-24px | Encabezados menores |
| Body | Regular (400) | 14-16px | Texto general |
| Small | Regular (400) | 12px | Notas legales, disclaimers |

### Reglas
- No usar más de 2 pesos tipográficos por pieza
- Interlineado mínimo: 1.4 para textos, 1.2 para títulos
- En carteles: tamaño mínimo de texto legible 18px',
    3, true
  ),
  (
    'p1000000-0004-4000-p000-000000000004',
    'Normas de colocación de PLV',
    '## Normas de colocación de material PLV

### Escaparates
- Los vinilos deben cubrir un máximo del **60%** de la superficie del cristal
- Dejar siempre visibilidad hacia el interior de la tienda
- El logotipo PTV debe estar siempre en la **esquina superior derecha**
- Altura mínima del logo en escaparate: 15cm

### Displays de mostrador
- Colocar en zona visible desde la entrada
- No apilar más de 2 displays en el mismo mostrador
- Mantener limpio y actualizado (retirar material de campañas caducadas)

### Roll-ups
- Colocar en zona de espera o entrada
- No bloquear zonas de paso
- Superficie necesaria: mínimo 1m x 0.5m libre

### Carteles
- Altura de colocación: entre 150cm y 200cm del suelo (centro del cartel)
- Usar sistemas de fijación autorizados (no cinta adhesiva visible)
- En cristal: usar ventosas o adhesivos removibles

### Material exterior
- Cumplir con la normativa municipal de publicidad exterior
- Los adhesivos de puerta deben estar a la altura de los ojos (160cm)
- Verificar que no se obstruyen señales de emergencia',
    4, true
  ),
  (
    'p1000000-0005-4000-p000-000000000005',
    'Preguntas frecuentes (FAQ)',
    '## Preguntas frecuentes

### ¿Cuánto tarda en llegar el material?
El plazo estándar es de **5-7 días laborables** desde la aprobación de la solicitud. Los envíos urgentes se procesan en 2-3 días.

### ¿Puedo solicitar material personalizado?
Sí, los vinilos de escaparate se fabrican a medida. Para otros materiales personalizados, crear una incidencia con categoría "Solicitud especial".

### ¿Qué hago si el material llega dañado?
Crear una **incidencia** inmediatamente con fotos del daño y del embalaje. No desechar el material dañado hasta que se resuelva la incidencia.

### ¿Con qué frecuencia puedo solicitar material?
- Flyers y folletos: sin límite (según stock disponible)
- Vinilos y carteles: cada 6 meses mínimo, salvo campañas especiales
- Roll-ups y displays: cada 12 meses, salvo deterioro justificado

### ¿Quién aprueba las solicitudes?
El **responsable de canal** revisa y aprueba todas las solicitudes. Las solicitudes urgentes se priorizan.

### ¿Necesito subir fotos?
- **Vinilos**: Obligatorio foto previa del escaparate + medidas
- **Kit verano y packs**: Obligatorio foto de la colocación final
- **Resto**: Recomendado pero no obligatorio',
    5, true
  );


-- ============================================================================
-- CONFIGURACIÓN DE LA APLICACIÓN (app_settings)
-- ============================================================================

INSERT INTO public.app_settings (id, key, value) VALUES
  ('s1000000-0001-4000-s000-000000000001', 'app_name',
    '"Gestor PLV — PTV Telecom"'::JSONB),
  ('s1000000-0002-4000-s000-000000000002', 'company_name',
    '"PTV Telecom"'::JSONB),
  ('s1000000-0003-4000-s000-000000000003', 'company_logo_url',
    '"/images/ptv-logo.svg"'::JSONB),
  ('s1000000-0004-4000-s000-000000000004', 'default_delivery_days',
    '7'::JSONB),
  ('s1000000-0005-4000-s000-000000000005', 'max_request_items',
    '15'::JSONB),
  ('s1000000-0006-4000-s000-000000000006', 'stale_request_days',
    '14'::JSONB),
  ('s1000000-0007-4000-s000-000000000007', 'support_email',
    '"soporte.plv@ptvtelecom.com"'::JSONB),
  ('s1000000-0008-4000-s000-000000000008', 'primary_color',
    '"#0052CC"'::JSONB),
  ('s1000000-0009-4000-s000-000000000009', 'request_auto_close_days',
    '30'::JSONB),
  ('s1000000-0010-4000-s000-000000000010', 'shipping_providers',
    '["SEUR", "MRW", "GLS", "Correos Express"]'::JSONB);


-- ============================================================================
-- FIN DE DATOS DE EJEMPLO
-- ============================================================================
