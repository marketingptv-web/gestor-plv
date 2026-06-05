'use client';

import React from 'react';
import styles from './Tabs.module.css';

export default function Tabs({
  tabs = [],
  activeTab,
  onChange,
  className = ''
}) {
  return (
    <div className={`${styles.tabsContainer} ${className}`}>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.key}
              role="tab"
              aria-selected={isActive}
              className={`${styles.tab} ${isActive ? styles.tabActive : ''}`}
              onClick={() => onChange && onChange(tab.key)}
            >
              {Icon && <Icon size={18} className={styles.tabIcon} />}
              <span className={styles.tabLabel}>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`${styles.badge} ${isActive ? styles.badgeActive : ''}`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
