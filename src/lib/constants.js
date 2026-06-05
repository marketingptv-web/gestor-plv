import { LayoutDashboard, Package, PlusCircle, FileText, CheckSquare, AlertTriangle, Store, BarChart3, Settings, Cog, BookOpen } from 'lucide-react';

export const REQUEST_STATUSES = {
  draft: { value: 'draft', label: 'Borrador', color: '#6B7280', bgColor: '#F3F4F6' },
  pending_review: { value: 'pending_review', label: 'Pendiente de revisión', color: '#F59E0B', bgColor: '#FEF3C7' },
  pending_info: { value: 'pending_info', label: 'Pendiente de información', color: '#e50695', bgColor: '#fde6f3' },
  approved: { value: 'approved', label: 'Aprobada', color: '#00b1aa', bgColor: '#e6f7f6' },
  rejected: { value: 'rejected', label: 'Rechazada', color: '#EF4444', bgColor: '#FEE2E2' },
  in_preparation: { value: 'in_preparation', label: 'En preparación', color: '#009690', bgColor: '#e6f7f6' },
  sent: { value: 'sent', label: 'Enviada / entregada', color: '#10B981', bgColor: '#D1FAE5' },
  pending_final_image: { value: 'pending_final_image', label: 'Pendiente de imagen final', color: '#e50695', bgColor: '#fde6f3' },
  closed: { value: 'closed', label: 'Cerrada', color: '#374151', bgColor: '#E5E7EB' },
  cancelled: { value: 'cancelled', label: 'Cancelada', color: '#6B7280', bgColor: '#F3F4F6' },
};

export const REQUEST_TYPES = {
  NEW_OPENING: 'new_opening',
  REPLACEMENT: 'replacement',
  ACTIVE_CAMPAIGN: 'active_campaign',
  IMAGE_IMPROVEMENT: 'image_improvement',
  DAMAGED_REPLACEMENT: 'damaged_replacement',
  OTHER: 'other'
};

export const REQUEST_TYPE_LABELS = {
  [REQUEST_TYPES.NEW_OPENING]: 'Nueva apertura',
  [REQUEST_TYPES.REPLACEMENT]: 'Reposición',
  [REQUEST_TYPES.ACTIVE_CAMPAIGN]: 'Campaña activa',
  [REQUEST_TYPES.IMAGE_IMPROVEMENT]: 'Mejora de imagen',
  [REQUEST_TYPES.DAMAGED_REPLACEMENT]: 'Material deteriorado/roto',
  [REQUEST_TYPES.OTHER]: 'Otro',
};

export const PRIORITIES = {
  low: { value: 'low', label: 'Baja', color: '#6B7280', bgColor: '#F3F4F6' },
  medium: { value: 'medium', label: 'Media', color: '#F59E0B', bgColor: '#FEF3C7' },
  high: { value: 'high', label: 'Alta', color: '#EF4444', bgColor: '#FEE2E2' },
};

export const ROLES = {
  gpv: 'GPV',
  responsable_canal: 'Responsable de Canal',
  admin: 'Administrador',
  marketing: 'Marketing',
};

export const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['gpv', 'responsable_canal', 'admin', 'marketing'] },
  { path: '/catalogo', label: 'Catálogo PLV', icon: Package, roles: ['gpv', 'responsable_canal', 'admin', 'marketing'] },
  { path: '/nueva-solicitud', label: 'Nueva solicitud', icon: PlusCircle, roles: ['gpv'] },
  { path: '/mis-solicitudes', label: 'Mis solicitudes', icon: FileText, roles: ['gpv'] },
  { path: '/aprobaciones', label: 'Aprobaciones', icon: CheckSquare, roles: ['responsable_canal', 'admin'] },
  { path: '/incidencias', label: 'Incidencias', icon: AlertTriangle, roles: ['gpv', 'responsable_canal', 'admin', 'marketing'] },
  { path: '/distribuidores', label: 'Distribuidores', icon: Store, roles: ['gpv', 'responsable_canal', 'admin', 'marketing'] },
  { path: '/stock', label: 'Stock', icon: BarChart3, roles: ['responsable_canal', 'admin'] },
  { path: '/administracion', label: 'Administración', icon: Settings, roles: ['admin'] },
  { path: '/configuracion', label: 'Configuración', icon: Cog, roles: ['admin'] },
  { path: '/guia-marca', label: 'Guía de marca', icon: BookOpen, roles: ['gpv', 'responsable_canal', 'admin', 'marketing'] },
];

export const getVisibleNavItems = (role) => {
  if (!role) return [];
  return NAV_ITEMS.filter(item => item.roles.includes(role));
};
