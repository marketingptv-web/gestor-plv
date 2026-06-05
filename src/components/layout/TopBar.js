'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Bell, Search, Menu } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/constants';
import styles from './TopBar.module.css';

export default function TopBar({ user, onMenuClick }) {
  const pathname = usePathname();
  const [hasNotifications, setHasNotifications] = useState(true);

  // Find the page title based on current route
  const currentNavItem = NAV_ITEMS.find(item => 
    pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  
  const pageTitle = currentNavItem ? currentNavItem.label : 'Gestor PLV';

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <h1 className={styles.pageTitle}>{pageTitle}</h1>
      </div>

      <div className={styles.center}>
        <div className={styles.searchContainer}>
          <Search size={18} className={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Buscar solicitudes, establecimientos..." 
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn}>
          <Bell size={20} />
          {hasNotifications && <span className={styles.notificationDot}></span>}
        </button>
        
        <div className={styles.userProfileMobile}>
          <div className={styles.avatar}>
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
      </div>
    </header>
  );
}
