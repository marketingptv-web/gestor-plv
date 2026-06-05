'use client';

import React, { useState } from 'react';
import { Store, PlusCircle, Search, MapPin, Eye } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './distribuidores.module.css';

const MOCK_STORES = [
  { id: '1', name: 'Telefonía García', city: 'Valencia', province: 'Valencia', gpv: 'Juan García', status: 'active', requests: 12 },
  { id: '2', name: 'Comunicaciones del Sur', city: 'Sevilla', province: 'Sevilla', gpv: 'Ana López', status: 'active', requests: 5 },
  { id: '3', name: 'TeleMadrid Store', city: 'Madrid', province: 'Madrid', gpv: 'Carlos Martín', status: 'active', requests: 8 },
  { id: '4', name: 'Conecta Barcelona', city: 'Barcelona', province: 'Barcelona', gpv: 'Juan García', status: 'inactive', requests: 2 },
  { id: '5', name: 'Telecom Norte', city: 'Bilbao', province: 'Vizcaya', gpv: 'Ana López', status: 'active', requests: 15 },
];

export default function DistribuidoresPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const columns = [
    { key: 'name', label: 'Nombre Comercial', sortable: true },
    { 
      key: 'location', 
      label: 'Ubicación',
      render: (_, row) => (
        <span className={styles.locationCell}>
          <MapPin size={14} className={styles.locationIcon} />
          {row.city}, {row.province}
        </span>
      )
    },
    { key: 'gpv', label: 'GPV Asignado', sortable: true },
    { 
      key: 'requests', 
      label: 'Solicitudes Totales', 
      align: 'center',
      sortable: true
    },
    { 
      key: 'status', 
      label: 'Estado',
      render: (val) => (
        <Badge 
          color={val === 'active' ? '#10B981' : '#6B7280'} 
          style={{ backgroundColor: val === 'active' ? '#D1FAE5' : '#F3F4F6' }}
        >
          {val === 'active' ? 'Activo' : 'Inactivo'}
        </Badge>
      )
    },
    {
      key: 'actions',
      label: '',
      align: 'right',
      render: (_, row) => (
        <Button variant="ghost" size="sm" icon={Eye}>Ver Perfil</Button>
      )
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Distribuidores</h1>
          <p className={styles.subtitle}>Directorio de tiendas y puntos de venta</p>
        </div>
        <Button variant="primary" icon={PlusCircle}>Nuevo Distribuidor</Button>
      </div>

      <Card padding="large">
        <div className={styles.filters}>
          <Input 
            placeholder="Buscar por nombre, ciudad o GPV..." 
            icon={Search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchBar}
          />
        </div>

        <Table 
          columns={columns} 
          data={MOCK_STORES}
          className={styles.table}
        />
      </Card>
    </div>
  );
}
