'use client';

import React, { forwardRef } from 'react';
import styles from './Select.module.css';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({
  label,
  error,
  helperText,
  options = [],
  placeholder,
  required = false,
  className = '',
  id,
  ...props
}, ref) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = !!error;
  
  return (
    <div className={`${styles.container} ${className}`}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.selectWrapper}>
        <select
          ref={ref}
          id={selectId}
          className={`${styles.select} ${hasError ? styles.selectError : ''}`}
          required={required}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <div className={styles.iconWrapper}>
          <ChevronDown size={18} />
        </div>
      </div>
      
      {hasError && <p className={styles.errorText}>{error}</p>}
      {!hasError && helperText && <p className={styles.helperText}>{helperText}</p>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
