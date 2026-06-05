'use client';

import { 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText,
  TrendingUp,
  TrendingDown
} from 'lucide-react';
import styles from './dashboard.module.css';

// Mock data
const STATS = [
  { id: 1, title: 'Solicitudes pendientes', value: '12', icon: Clock, color: 'warning', trend: '+2', trendDirection: 'up' },
  { id: 2, title: 'Aprobadas este mes', value: '45', icon: CheckCircle, color: 'turquoise', trend: '+15%', trendDirection: 'up' },
  { id: 3, title: 'Incidencias abiertas', value: '3', icon: AlertTriangle, color: 'fuchsia', trend: '-1', trendDirection: 'down' },
  { id: 4, title: 'Total materiales', value: '2.540', icon: Package, color: 'gray', trend: '+120', trendDirection: 'up' },
];

const RECENT_ACTIVITY = [
  { id: 1, action: 'Nueva solicitud creada', item: 'PLV-2026-0012', user: 'Ana López', time: 'hace 10 minutos', type: 'info' },
  { id: 2, action: 'Solicitud aprobada', item: 'PLV-2026-0008', user: 'María Fernández', time: 'hace 1 hora', type: 'success' },
  { id: 3, action: 'Incidencia reportada', item: 'INC-2026-0003', user: 'Carlos Martín', time: 'hace 2 horas', type: 'error' },
  { id: 4, action: 'Stock actualizado', item: 'Cartel Zapi TV', user: 'Admin', time: 'hace 5 horas', type: 'default' },
  { id: 5, action: 'Material entregado', item: 'PLV-2026-0005', user: 'Juan García', time: 'ayer', type: 'success' },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Hola, Juan</h1>
        <p className={styles.subtitle}>Aquí tienes un resumen de la actividad reciente</p>
      </div>

      <div className={styles.statsGrid}>
        {STATS.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className={`${styles.statCard} ${styles[`statCard${stat.color.charAt(0).toUpperCase() + stat.color.slice(1)}`]}`}>
              <div className={styles.statContent}>
                <div>
                  <p className={styles.statTitle}>{stat.title}</p>
                  <h3 className={styles.statValue}>{stat.value}</h3>
                </div>
                <div className={`${styles.iconWrapper} ${styles[`icon${stat.color.charAt(0).toUpperCase() + stat.color.slice(1)}`]}`}>
                  <Icon size={24} />
                </div>
              </div>
              <div className={styles.statFooter}>
                <span className={`${styles.trend} ${stat.trendDirection === 'up' && stat.color !== 'fuchsia' ? styles.trendUp : styles.trendDown}`}>
                  {stat.trendDirection === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {stat.trend}
                </span>
                <span className={styles.trendLabel}>vs mes anterior</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainCol}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Últimas solicitudes</h3>
              <button className={styles.btnText}>Ver todas</button>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.emptyState}>
                <FileText size={32} className={styles.emptyIcon} />
                <p>Las solicitudes recientes aparecerán aquí</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.sideCol}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h3 className={styles.cardTitle}>Actividad reciente</h3>
            </div>
            <div className={styles.activityFeed}>
              {RECENT_ACTIVITY.map(activity => (
                <div key={activity.id} className={styles.activityItem}>
                  <div className={`${styles.activityDot} ${styles[`activityDot${activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}`]}`}></div>
                  <div className={styles.activityContent}>
                    <p className={styles.activityText}>
                      <strong>{activity.action}</strong> · {activity.item}
                    </p>
                    <p className={styles.activityMeta}>
                      {activity.user} · {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
