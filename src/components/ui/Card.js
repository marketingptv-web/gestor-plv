'use client';

import React from 'react';
import styles from './Card.module.css';

export default function Card({
  title,
  subtitle,
  icon: Icon,
  headerAction,
  padding = 'normal', // 'none', 'small', 'normal', 'large'
  hoverable = false,
  accent = false,
  className = '',
  children,
  ...props
}) {
  const baseClass = styles.card;
  const paddingClass = styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`];
  const hoverClass = hoverable ? styles.hoverable : '';
  const accentClass = accent ? styles.accent : '';
  
  const combinedClasses = `${baseClass} ${paddingClass} ${hoverClass} ${accentClass} ${className}`.trim();

  const hasHeader = title || subtitle || Icon || headerAction;

  return (
    <div className={combinedClasses} {...props}>
      {hasHeader && (
        <div className={styles.header}>
          <div className={styles.headerTitleArea}>
            {Icon && <div className={styles.iconWrapper}><Icon size={20} /></div>}
            <div className={styles.titleWrapper}>
              {title && <h3 className={styles.title}>{title}</h3>}
              {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
          </div>
          {headerAction && <div className={styles.headerAction}>{headerAction}</div>}
        </div>
      )}
      <div className={styles.body}>
        {children}
      </div>
    </div>
  );
}
