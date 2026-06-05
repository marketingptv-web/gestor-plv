'use client';

import React, { useState } from 'react';
import { BarChart3, PlusCircle, Search, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './stock.module.css';

const MOCK_STOCK = [
  { id: '1', name: 'Vinilo escaparate PTV Telecom', category: 'Vinilos', stock: 45, minimum: 50, reserved: 12, status: 'low_stock' },
  { id: '2', name: 'Cartel fibra + móvil', category: 'Cartelería', stock: 180, minimum: 100, reserved: 20, status: 'in_stock' },
  { id: '3', name: 'Flyer servicios PTV', category: 'Flyers', stock: 4500, minimum: 1000, reserved: 500, status: 'in_stock' },
  { id: '4', name: 'Roll-up corporativo PTV', category: 'Roll-up', stock: 5, minimum: 10, reserved: 2, status: 'low_stock' },
  { id: '5', name: 'Pack bienvenida distribuidor', category: 'Merchandising', stock: 0, minimum: 20, reserved: 0, status: 'out_of_stock' },
];

export default function StockPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const columns = [
    { key: 'name', label: 'Material', sortable: true },
    { key: 'category', label: 'Categoría', sortable: true },
    { 
      key: 'stock', 
      label: 'Stock Disponible', 
      align: 'right',
      sortable: true,
      render: (val, row) => (
        <span className={`${styles.stockValue} ${val <= row.minimum ? styles.stockLow : ''}`}>
          {val}
        </span>
      )
    },
    { 
      key: 'reserved', 
      label: 'Reservado', 
      align: 'right',
      render: (val) => <span className={styles.reservedValue}>{val}</span>
    },
    { 
      key: 'status', 
      label: 'Estado',
      render: (val) => {
        if (val === 'out_of_stock') return <Badge color="#EF4444" style={{backgroundColor: '#FEE2E2'}}>Agotado</Badge>;
        if (val === 'low_stock') return <Badge color="#F59E0B" style={{backgroundColor: '#FEF3C7'}}>Stock Bajo</Badge>;
        return <Badge color="#10B981" style={{backgroundColor: '#D1FAE5'}}>En Stock</Badge>;
      }
    },
    {
      key: 'actions',
      label: 'Movimientos',
      align: 'right',
      render: () => (
        <div className={styles.actionButtons}>
          <Button variant="outline" size="sm" icon={ArrowUpRight} className={styles.btnIn}>Entrada</Button>
          <Button variant="outline" size="sm" icon={ArrowDownRight} className={styles.btnOut}>Salida</Button>
        </div>
      )
    }
  ];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Control de Stock</h1>
          <p className={styles.subtitle}>Gestiona el inventario de materiales PLV</p>
        </div>
        <Button variant="primary" icon={PlusCircle}>Nuevo Material</Button>
      </div>

      <div className={styles.statsGrid}>
        <Card className={styles.statCard} padding="normal" accent>
          <div className={styles.statContent}>
            <div>
              <p className={styles.statLabel}>Total Referencias</p>
              <h3 className={styles.statValue}>124</h3>
            </div>
            <div className={styles.statIcon}><BarChart3 size={24} /></div>
          </div>
        </Card>
        <Card className={styles.statCard} padding="normal" style={{ borderTopColor: '#F59E0B' }} accent>
          <div className={styles.statContent}>
            <div>
              <p className={styles.statLabel}>Stock Bajo</p>
              <h3 className={styles.statValue}>12</h3>
            </div>
            <div className={styles.statIcon} style={{ color: '#F59E0B', backgroundColor: '#FEF3C7' }}><AlertTriangle size={24} /></div>
          </div>
        </Card>
        <Card className={styles.statCard} padding="normal" style={{ borderTopColor: '#EF4444' }} accent>
          <div className={styles.statContent}>
            <div>
              <p className={styles.statLabel}>Agotados</p>
              <h3 className={styles.statValue}>3</h3>
            </div>
            <div className={styles.statIcon} style={{ color: '#EF4444', backgroundColor: '#FEE2E2' }}><AlertTriangle size={24} /></div>
          </div>
        </Card>
      </div>

      <Card padding="large">
        <div className={styles.filters}>
          <Input 
            placeholder="Buscar material o categoría..." 
            icon={Search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchBar}
          />
        </div>

        <Table 
          columns={columns} 
          data={MOCK_STOCK}
          className={styles.table}
        />
      </Card>
    </div>
  );
}
