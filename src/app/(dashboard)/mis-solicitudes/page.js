'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Eye, Clock, CheckCircle, XCircle, AlertTriangle, Filter, Search, ChevronDown, X, Package } from 'lucide-react';
import styles from './solicitudes.module.css';

const MOCK_REQUESTS = [
  {
    id: '1', request_code: 'PLV-2026-0001', status: 'pending_review',
    priority: 'high', request_type: 'new_opening', created_at: '2026-06-01T10:30:00',
    store: { commercial_name: 'Telefonía García', city: 'Valencia', province: 'Valencia' },
    items: [
      { name: 'Vinilo escaparate PTV Telecom', quantity: 2 },
      { name: 'Cartel fibra + móvil', quantity: 5 },
    ],
    total_items: 2,
  },
  {
    id: '2', request_code: 'PLV-2026-0002', status: 'approved',
    priority: 'medium', request_type: 'replacement', created_at: '2026-05-28T14:15:00',
    store: { commercial_name: 'Comunicaciones del Sur', city: 'Sevilla', province: 'Sevilla' },
    items: [
      { name: 'Flyer servicios PTV', quantity: 200 },
      { name: 'Display mostrador PTV', quantity: 2 },
    ],
    total_items: 2,
  },
  {
    id: '3', request_code: 'PLV-2026-0003', status: 'rejected',
    priority: 'low', request_type: 'active_campaign', created_at: '2026-05-25T09:00:00',
    rejection_reason: 'El establecimiento ya recibió material de campaña la semana pasada.',
    store: { commercial_name: 'TeleMadrid Store', city: 'Madrid', province: 'Madrid' },
    items: [
      { name: 'Kit campaña verano 2026', quantity: 1 },
    ],
    total_items: 1,
  },
  {
    id: '4', request_code: 'PLV-2026-0004', status: 'pending_info',
    priority: 'high', request_type: 'image_improvement', created_at: '2026-05-20T16:45:00',
    store: { commercial_name: 'Conecta Barcelona', city: 'Barcelona', province: 'Barcelona' },
    items: [
      { name: 'Vinilo escaparate PTV Telecom', quantity: 1 },
      { name: 'Adhesivo puerta PTV', quantity: 3 },
    ],
    total_items: 2,
  },
  {
    id: '5', request_code: 'PLV-2026-0005', status: 'sent',
    priority: 'medium', request_type: 'new_opening', created_at: '2026-05-15T11:20:00',
    store: { commercial_name: 'Telecom Norte', city: 'Bilbao', province: 'Vizcaya' },
    items: [
      { name: 'Pack bienvenida distribuidor', quantity: 1 },
      { name: 'Roll-up corporativo PTV', quantity: 1 },
      { name: 'Flyer servicios PTV', quantity: 100 },
    ],
    total_items: 3,
  },
  {
    id: '6', request_code: 'PLV-2026-0006', status: 'pending_final_image',
    priority: 'medium', request_type: 'replacement', created_at: '2026-05-10T08:00:00',
    store: { commercial_name: 'Telefonía García', city: 'Valencia', province: 'Valencia' },
    items: [
      { name: 'Vinilo escaparate PTV Telecom', quantity: 1 },
    ],
    total_items: 1,
  },
  {
    id: '7', request_code: 'PLV-2026-0007', status: 'draft',
    priority: 'low', request_type: 'other', created_at: '2026-06-04T17:30:00',
    store: { commercial_name: 'Comunicaciones del Sur', city: 'Sevilla', province: 'Sevilla' },
    items: [
      { name: 'Creatividad digital WhatsApp', quantity: 1 },
    ],
    total_items: 1,
  },
];

const STATUS_CONFIG = {
  draft: { label: 'Borrador', color: '#6B7280', bg: '#F3F4F6', icon: FileText },
  pending_review: { label: 'Pendiente de revisión', color: '#92400E', bg: '#FEF3C7', icon: Clock },
  pending_info: { label: 'Pendiente de información', color: '#e50695', bg: '#fde6f3', icon: AlertTriangle },
  approved: { label: 'Aprobada', color: '#047857', bg: '#e6f7f6', icon: CheckCircle },
  rejected: { label: 'Rechazada', color: '#991B1B', bg: '#FEE2E2', icon: XCircle },
  in_preparation: { label: 'En preparación', color: '#00b1aa', bg: '#e6f7f6', icon: Package },
  sent: { label: 'Enviada / entregada', color: '#047857', bg: '#D1FAE5', icon: CheckCircle },
  pending_final_image: { label: 'Pendiente de imagen final', color: '#e50695', bg: '#fde6f3', icon: AlertTriangle },
  closed: { label: 'Cerrada', color: '#374151', bg: '#E5E7EB', icon: CheckCircle },
  cancelled: { label: 'Cancelada', color: '#6B7280', bg: '#F3F4F6', icon: XCircle },
};

const PRIORITY_CONFIG = {
  low: { label: 'Baja', color: '#6B7280', bg: '#F3F4F6' },
  medium: { label: 'Media', color: '#92400E', bg: '#FEF3C7' },
  high: { label: 'Alta', color: '#991B1B', bg: '#FEE2E2' },
};

const REQUEST_TYPE_LABELS = {
  new_opening: 'Nueva apertura',
  replacement: 'Reposición',
  active_campaign: 'Campaña activa',
  image_improvement: 'Mejora de imagen',
  damaged_replacement: 'Sustitución material deteriorado',
  other: 'Otro',
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatRelativeTime(dateStr) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Ayer';
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  return formatDate(dateStr);
}

export default function MisSolicitudesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const statusCounts = MOCK_REQUESTS.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});

  const filteredRequests = MOCK_REQUESTS.filter(r => {
    const matchesSearch = r.request_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.store.commercial_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Mis solicitudes</h1>
          <p className={styles.subtitle}>{MOCK_REQUESTS.length} solicitudes en total</p>
        </div>
        <button
          className={styles.newRequestBtn}
          onClick={() => router.push('/nueva-solicitud')}
        >
          <FileText size={18} />
          Nueva solicitud
        </button>
      </div>

      {/* Status summary cards */}
      <div className={styles.statusCards}>
        {[
          { key: 'pending_review', label: 'Pendientes' },
          { key: 'approved', label: 'Aprobadas' },
          { key: 'pending_info', label: 'Info. pendiente' },
          { key: 'rejected', label: 'Rechazadas' },
          { key: 'sent', label: 'Enviadas' },
        ].map(({ key, label }) => {
          const conf = STATUS_CONFIG[key];
          return (
            <button
              key={key}
              className={`${styles.statusCard} ${statusFilter === key ? styles.statusCardActive : ''}`}
              onClick={() => setStatusFilter(statusFilter === key ? 'all' : key)}
              style={{ '--accent-color': conf.color, '--accent-bg': conf.bg }}
            >
              <span className={styles.statusCardCount}>{statusCounts[key] || 0}</span>
              <span className={styles.statusCardLabel}>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Search & filters */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrapper}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar por código o establecimiento..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          {searchQuery && (
            <button className={styles.clearSearch} onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>
        <div className={styles.filterGroup}>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="all">Todos los estados</option>
            {Object.entries(STATUS_CONFIG).map(([key, conf]) => (
              <option key={key} value={key}>{conf.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Request list */}
      {filteredRequests.length === 0 ? (
        <div className={styles.emptyState}>
          <FileText size={48} />
          <h3>No se encontraron solicitudes</h3>
          <p>Prueba con otros filtros o crea una nueva solicitud</p>
        </div>
      ) : (
        <div className={styles.requestList}>
          {filteredRequests.map((request, index) => {
            const statusConf = STATUS_CONFIG[request.status];
            const priorityConf = PRIORITY_CONFIG[request.priority];
            const StatusIcon = statusConf.icon;

            return (
              <div
                key={request.id}
                className={styles.requestCard}
                onClick={() => router.push(`/mis-solicitudes/${request.id}`)}
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className={styles.requestCardLeft}>
                  <div className={styles.requestStatus} style={{ background: statusConf.bg }}>
                    <StatusIcon size={20} style={{ color: statusConf.color }} />
                  </div>
                </div>

                <div className={styles.requestCardBody}>
                  <div className={styles.requestCardHeader}>
                    <span className={styles.requestCode}>{request.request_code}</span>
                    <div className={styles.requestBadges}>
                      <span className={styles.badge} style={{ background: statusConf.bg, color: statusConf.color }}>
                        {statusConf.label}
                      </span>
                      <span className={styles.badge} style={{ background: priorityConf.bg, color: priorityConf.color }}>
                        {priorityConf.label}
                      </span>
                    </div>
                  </div>

                  <h3 className={styles.requestStoreName}>{request.store.commercial_name}</h3>
                  <p className={styles.requestLocation}>
                    📍 {request.store.city}, {request.store.province}
                    <span className={styles.requestType}> · {REQUEST_TYPE_LABELS[request.request_type]}</span>
                  </p>

                  <div className={styles.requestItems}>
                    {request.items.map((item, i) => (
                      <span key={i} className={styles.requestItemTag}>
                        {item.name} ×{item.quantity}
                      </span>
                    ))}
                  </div>

                  {request.rejection_reason && (
                    <div className={styles.rejectionNote}>
                      <XCircle size={14} />
                      {request.rejection_reason}
                    </div>
                  )}
                </div>

                <div className={styles.requestCardRight}>
                  <span className={styles.requestDate}>{formatRelativeTime(request.created_at)}</span>
                  <Eye size={16} className={styles.viewIcon} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
