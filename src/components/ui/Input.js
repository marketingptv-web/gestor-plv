'use client';

import React, { forwardRef } from 'react';
import styles from './Input.module.css';

const Input = forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  required = false,
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = !!error;
  
  return (
    <div className={`${styles.container} ${className}`}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.inputWrapper}>
        {Icon && (
          <div className={`${styles.iconWrapper} ${hasError ? styles.iconError : ''}`}>
            <Icon size={18} />
          </div>
        )}
        
        <input
          ref={ref}
          id={inputId}
          className={`
            ${styles.input} 
            ${Icon ? styles.hasIcon : ''} 
            ${hasError ? styles.inputError : ''}
          `}
          required={required}
          {...props}
        />
      </div>
      
      {hasError && <p className={styles.errorText}>{error}</p>}
      {!hasError && helperText && <p className={styles.helperText}>{helperText}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
