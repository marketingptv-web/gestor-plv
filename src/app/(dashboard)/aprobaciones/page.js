'use client';

import React, { useState } from 'react';
import { CheckSquare, CheckCircle, XCircle, Eye } from 'lucide-react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Tabs from '@/components/ui/Tabs';
import Modal from '@/components/ui/Modal';
import TextArea from '@/components/ui/TextArea';
import { REQUEST_STATUSES, PRIORITIES, REQUEST_TYPE_LABELS } from '@/lib/constants';
import styles from './aprobaciones.module.css';

// Mock data
const MOCK_APPROVALS = [
  { 
    id: 'req-1', 
    code: 'PLV-2026-0042', 
    store: 'Telefonía García - Valencia', 
    gpv: 'Juan García', 
    type: 'new_opening', 
    date: '2026-06-04', 
    priority: 'high', 
    status: 'pending_review',
    itemsCount: 5
  },
  { 
    id: 'req-2', 
    code: 'PLV-2026-0041', 
    store: 'Comunicaciones del Sur - Sevilla', 
    gpv: 'Ana López', 
    type: 'replacement', 
    date: '2026-06-03', 
    priority: 'medium', 
    status: 'pending_review',
    itemsCount: 2
  },
  { 
    id: 'req-3', 
    code: 'PLV-2026-0039', 
    store: 'Telecom Norte - Bilbao', 
    gpv: 'Carlos Martín', 
    type: 'active_campaign', 
    date: '2026-06-02', 
    priority: 'medium', 
    status: 'pending_info',
    itemsCount: 1
  },
];

export default function AprobacionesPage() {
  const [activeTab, setActiveTab] = useState('pending');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionType, setActionType] = useState(null); // 'approve' or 'reject'
  const [reason, setReason] = useState('');

  const TABS = [
    { key: 'pending', label: 'Pendientes', icon: CheckSquare, count: 2 },
    { key: 'info_needed', label: 'Falta información', count: 1 },
    { key: 'history', label: 'Historial' },
  ];

  const columns = [
    { key: 'code', label: 'Código', sortable: true },
    { key: 'date', label: 'Fecha', sortable: true },
    { key: 'store', label: 'Establecimiento', sortable: true },
    { key: 'gpv', label: 'GPV', sortable: true },
    { 
      key: 'type', 
      label: 'Tipo',
      render: (val) => REQUEST_TYPE_LABELS[val] || val
    },
    { 
      key: 'priority', 
      label: 'Prioridad',
      render: (val) => <Badge priority={val} variant="priority" size="sm" />
    },
    { 
      key: 'actions', 
      label: 'Acciones', 
      align: 'right',
      render: (_, row) => (
        <div className={styles.actionsCell}>
          <Button variant="ghost" size="sm" icon={Eye} onClick={(e) => { e.stopPropagation(); console.log('View', row.id); }}>
            Ver
          </Button>
          {row.status === 'pending_review' && (
            <>
              <Button 
                variant="outline" 
                size="sm" 
                className={styles.approveBtn}
                onClick={(e) => { e.stopPropagation(); openActionModal(row, 'approve'); }}
              >
                Aprobar
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className={styles.rejectBtn}
                onClick={(e) => { e.stopPropagation(); openActionModal(row, 'reject'); }}
              >
                Rechazar
              </Button>
            </>
          )}
        </div>
      )
    }
  ];

  const filteredData = MOCK_APPROVALS.filter(req => {
    if (activeTab === 'pending') return req.status === 'pending_review';
    if (activeTab === 'info_needed') return req.status === 'pending_info';
    return req.status === 'approved' || req.status === 'rejected'; // history
  });

  const openActionModal = (request, action) => {
    setSelectedRequest(request);
    setActionType(action);
    setReason('');
    setIsModalOpen(true);
  };

  const handleConfirmAction = () => {
    console.log(`Confirmed ${actionType} for ${selectedRequest.code} with reason: ${reason}`);
    setIsModalOpen(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Aprobaciones de PLV</h1>
        <p className={styles.subtitle}>Gestiona las solicitudes de material de los GPVs</p>
      </div>

      <Card padding="none">
        <Tabs 
          tabs={TABS} 
          activeTab={activeTab} 
          onChange={setActiveTab} 
        />
        <div className={styles.tableWrapper}>
          <Table 
            columns={columns} 
            data={filteredData}
            emptyMessage={`No hay solicitudes ${activeTab === 'pending' ? 'pendientes de revisión' : 'en esta sección'}.`}
            onRowClick={(row) => console.log('Row clicked:', row.id)}
          />
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={actionType === 'approve' ? 'Aprobar solicitud' : 'Rechazar solicitud'}
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button 
              variant={actionType === 'approve' ? 'primary' : 'danger'}
              icon={actionType === 'approve' ? CheckCircle : XCircle}
              onClick={handleConfirmAction}
              disabled={actionType === 'reject' && !reason.trim()}
            >
              {actionType === 'approve' ? 'Confirmar Aprobación' : 'Confirmar Rechazo'}
            </Button>
          </>
        }
      >
        <div className={styles.modalContent}>
          <p className={styles.modalText}>
            ¿Estás seguro de que quieres <strong>{actionType === 'approve' ? 'aprobar' : 'rechazar'}</strong> la solicitud <strong>{selectedRequest?.code}</strong> del establecimiento <strong>{selectedRequest?.store}</strong>?
          </p>
          
          <TextArea
            label={actionType === 'approve' ? 'Comentarios adicionales (Opcional)' : 'Motivo del rechazo'}
            required={actionType === 'reject'}
            placeholder={actionType === 'approve' ? 'Añade alguna nota para el GPV o almacén...' : 'Explica por qué se rechaza la solicitud...'}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className={styles.modalTextarea}
          />
        </div>
      </Modal>
    </div>
  );
}
