'use client';

import { useState } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';
import MobileNav from '@/components/layout/MobileNav';
import styles from './dashboard-layout.module.css';

// TODO: Replace with real AuthContext later
const MOCK_USER = {
  name: 'Juan García López',
  email: 'juan.garcia@ptvtelecom.com',
  role: 'gpv'
};

export default function DashboardLayout({ children }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // In a real app we would get this from useAuth()
  const user = MOCK_USER;

  if (!user) {
    return <div className={styles.loading}>Cargando sesión...</div>;
  }

  return (
    <div className={styles.layout}>
      <Sidebar 
        user={user} 
        collapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      
      <MobileNav 
        user={user} 
        isOpen={mobileNavOpen} 
        onClose={() => setMobileNavOpen(false)} 
      />

      <div className={`${styles.main} ${sidebarCollapsed ? styles.mainCollapsed : ''}`}>
        <TopBar 
          user={user} 
          onMenuClick={() => setMobileNavOpen(true)} 
        />
        
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}
