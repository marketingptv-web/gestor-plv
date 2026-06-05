'use client';

import React from 'react';
import Image from 'next/image';
import styles from './Avatar.module.css';

export default function Avatar({
  src,
  name,
  size = 'md', // 'sm', 'md', 'lg', 'xl'
  className = '',
}) {
  const getInitials = (nameStr) => {
    if (!nameStr) return '?';
    const parts = nameStr.split(' ');
    if (parts.length >= 2) {
      return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase();
    }
    return nameStr.charAt(0).toUpperCase();
  };

  const baseClass = styles.avatar;
  const sizeClass = styles[size] || styles.md;
  const combinedClasses = `${baseClass} ${sizeClass} ${className}`.trim();

  return (
    <div className={combinedClasses} title={name}>
      {src ? (
        <Image 
          src={src} 
          alt={name || 'Avatar'} 
          fill
          className={styles.image}
        />
      ) : (
        <span className={styles.initials}>{getInitials(name)}</span>
      )}
    </div>
  );
}
