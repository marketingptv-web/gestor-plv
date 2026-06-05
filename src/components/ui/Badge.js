'use client';

import React from 'react';
import styles from './Badge.module.css';
import { REQUEST_STATUSES, PRIORITIES } from '@/lib/constants';

export default function Badge({
  status,
  priority,
  variant = 'custom', // 'status', 'priority', 'custom'
  color = 'gray',
  size = 'md', // 'sm', 'md'
  className = '',
  children,
  ...props
}) {
  let finalColor = color;
  let finalBg = `var(--gray-100)`;
  let label = children;
  let hasDot = false;

  if (variant === 'status' && status && REQUEST_STATUSES[status]) {
    finalColor = REQUEST_STATUSES[status].color;
    finalBg = REQUEST_STATUSES[status].bgColor;
    label = label || REQUEST_STATUSES[status].label;
  } else if (variant === 'priority' && priority && PRIORITIES[priority]) {
    finalColor = PRIORITIES[priority].color;
    finalBg = PRIORITIES[priority].bgColor;
    label = label || PRIORITIES[priority].label;
    if (priority === 'high') hasDot = true;
  }

  const baseClass = styles.badge;
  const sizeClass = styles[size] || styles.md;
  const dotClass = hasDot ? styles.hasDot : '';
  
  const combinedClasses = `${baseClass} ${sizeClass} ${dotClass} ${className}`.trim();

  return (
    <span 
      className={combinedClasses} 
      style={{ color: finalColor, backgroundColor: finalBg }}
      {...props}
    >
      {hasDot && <span className={styles.dot} style={{ backgroundColor: finalColor }}></span>}
      {label}
    </span>
  );
}
