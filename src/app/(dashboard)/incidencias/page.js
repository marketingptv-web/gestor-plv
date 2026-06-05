'use client';

import React, { useState } from 'react';
import { AlertTriangle, PlusCircle, Search, Eye } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import styles from './incidencias.module.css';

const MOCK_INCIDENTS = [
  { id: '1', code: 'INC-2026-0012', requestCode: 'PLV-2026-0038', store: 'Telefonía García', date: '2026-06-05', category: 'Material dañado', status: 'open', priority: 'high' },
  { id: '2', code: 'INC-2026-0011', requestCode: 'PLV-2026-0021', store: 'Comunicaciones del Sur', date: '2026-06-03', category: 'Error de envío', status: 'in_progress', priority: 'medium' },
  { id: '3', code: 'INC-2026-0010', requestCode: 'PLV-2026-0015', store: 'TeleMadrid Store', date: '2026-06-01', category: 'Material faltante', status: 'resolved', priority: 'low' },
];

const INCIDENT_STATUSES = {
  open: { label: 'Abierta', color: '#EF4444', bgColor: '#FEE2E2' },
  in_progress: { label: 'En proceso', color: '#F59E0B', bgColor: '#FEF3C7' },
  pending_info: { label: 'Esperando info.', color: '#e50695', bgColor: '#fde6f3' },
  resolved: { label: 'Resuelta', color: '#10B981', bgColor: '#D1FAE5' },
  closed: { label: 'Cerrada', color: '#6B7280', bgColor: '#F3F4F6' },
};

export default function IncidenciasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const columns = [
    { key: 'code', label: 'Incidencia', sortable: true },
    { key: 'requestCode', label: 'Ref. Solicitud' },
    { key: 'date', label: 'Fecha', sortable: true },
    { key: 'store', label: 'Establecimiento', sortable: true },
    { key: 'category', label: 'Categoría' },
    { 
      key: 'priority', 
      label: 'Prioridad',
      render: (val) => <Badge priority={val} variant="priority" size="sm" />
    },
    { 
      key: 'status', 
      label: 'Estado',
      render: (val) => <Badge color={INCIDENT_STATUSES[val].color} style={{ backgroundColor: INCIDENT_STATUSES[val].bgColor }} size="sm">{INCIDENT_STATUSES[val].label}</Badge>
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      render: (_, row) => (
        <Button variant="ghost" size="sm" icon={Eye}>Ver</Button>
      )
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Incidencias</h1>
          <p className={styles.subtitle}>Gestiona problemas con el material o envíos</p>
        </div>
        <Button variant="primary" icon={PlusCircle}>Nueva Incidencia</Button>
      </div>

      <Card padding="large">
        <div className={styles.filters}>
          <Input 
            placeholder="Buscar por código o distribuidor..." 
            icon={Search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchBar}
          />
          <Select 
            options={[
              { value: '', label: 'Todos los estados' },
              { value: 'open', label: 'Abiertas' },
              { value: 'in_progress', label: 'En proceso' },
              { value: 'resolved', label: 'Resueltas' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.statusFilter}
          />
        </div>

        <Table 
          columns={columns} 
          data={MOCK_INCIDENTS}
          className={styles.table}
        />
      </Card>
    </div>
  );
}
