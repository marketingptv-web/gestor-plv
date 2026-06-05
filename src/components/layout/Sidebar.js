'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LogOut, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { getVisibleNavItems, ROLES } from '@/lib/constants';
import styles from './Sidebar.module.css';

export default function Sidebar({ user, collapsed, onToggle }) {
  const pathname = usePathname();
  const navItems = getVisibleNavItems(user?.role);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <div className={styles.header}>
        {!collapsed && (
          <div className={styles.logoInfo}>
            <div className={styles.logoPlaceholder}>PTV</div>
            <span className={styles.appName}>Gestor PLV</span>
          </div>
        )}
        {collapsed && <div className={styles.logoPlaceholderSmall}>PTV</div>}
        
        <button className={styles.collapseBtn} onClick={onToggle}>
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);
            
            return (
              <li key={item.path} className={styles.navItem}>
                <Link 
                  href={item.path}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                  title={collapsed ? item.label : ''}
                >
                  <Icon size={20} className={styles.navIcon} />
                  {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            {user?.name?.charAt(0) || 'U'}
          </div>
          {!collapsed && (
            <div className={styles.userDetails}>
              <span className={styles.userName}>{user?.name}</span>
              <span className={styles.userRole}>{ROLES[user?.role]}</span>
            </div>
          )}
        </div>
        <button 
          className={styles.logoutBtn} 
          title={collapsed ? "Cerrar sesión" : ""}
        >
          <LogOut size={20} />
          {!collapsed && <span>Cerrar sesión</span>}
        </button>
      </div>
    </aside>
  );
}
