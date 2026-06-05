'use client';

import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';
import styles from './Table.module.css';

export default function Table({
  columns = [],
  data = [],
  onSort,
  sortKey,
  sortDir,
  emptyMessage = 'No hay datos disponibles',
  loading = false,
  className = '',
  onRowClick
}) {
  const handleSort = (key) => {
    if (onSort) {
      if (sortKey === key) {
        onSort(key, sortDir === 'asc' ? 'desc' : 'asc');
      } else {
        onSort(key, 'asc');
      }
    }
  };

  const getSortIcon = (key, isSortable) => {
    if (!isSortable) return null;
    
    if (sortKey !== key) {
      return <ArrowUpDown size={14} className={styles.sortIconInactive} />;
    }
    
    return sortDir === 'asc' 
      ? <ChevronUp size={14} className={styles.sortIconActive} />
      : <ChevronDown size={14} className={styles.sortIconActive} />;
  };

  return (
    <div className={`${styles.tableContainer} ${className}`}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th 
                key={col.key} 
                className={`${styles.th} ${col.sortable ? styles.sortable : ''} ${col.align === 'right' ? styles.alignRight : col.align === 'center' ? styles.alignCenter : ''}`}
                onClick={() => col.sortable && handleSort(col.key)}
                style={{ width: col.width }}
              >
                <div className={`${styles.thContent} ${col.align === 'right' ? styles.justifyEnd : col.align === 'center' ? styles.justifyCenter : ''}`}>
                  {col.label}
                  {getSortIcon(col.key, col.sortable)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <tr key={`skeleton-${idx}`}>
                {columns.map((col) => (
                  <td key={`skeleton-${idx}-${col.key}`} className={styles.td}>
                    <div className={styles.skeletonLine}></div>
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.emptyState}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr 
                key={row.id || rowIndex} 
                className={`${styles.tr} ${onRowClick ? styles.clickableRow : ''}`}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((col) => (
                  <td 
                    key={`${row.id || rowIndex}-${col.key}`} 
                    className={`${styles.td} ${col.align === 'right' ? styles.alignRight : col.align === 'center' ? styles.alignCenter : ''}`}
                  >
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
