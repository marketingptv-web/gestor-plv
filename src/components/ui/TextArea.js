'use client';

import React, { forwardRef, useState } from 'react';
import styles from './TextArea.module.css';

const TextArea = forwardRef(({
  label,
  error,
  helperText,
  required = false,
  maxLength,
  className = '',
  rows = 4,
  value = '',
  onChange,
  id,
  ...props
}, ref) => {
  const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
  const hasError = !!error;
  const [charCount, setCharCount] = useState(value ? String(value).length : 0);
  
  const handleChange = (e) => {
    setCharCount(e.target.value.length);
    if (onChange) onChange(e);
  };
  
  return (
    <div className={`${styles.container} ${className}`}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}
      
      <div className={styles.textareaWrapper}>
        <textarea
          ref={ref}
          id={textareaId}
          className={`${styles.textarea} ${hasError ? styles.textareaError : ''}`}
          required={required}
          maxLength={maxLength}
          rows={rows}
          value={value}
          onChange={handleChange}
          {...props}
        />
      </div>
      
      <div className={styles.footer}>
        <div className={styles.messageArea}>
          {hasError && <p className={styles.errorText}>{error}</p>}
          {!hasError && helperText && <p className={styles.helperText}>{helperText}</p>}
        </div>
        
        {maxLength && (
          <div className={`${styles.charCount} ${charCount >= maxLength ? styles.charCountMax : ''}`}>
            {charCount}/{maxLength}
          </div>
        )}
      </div>
    </div>
  );
});

TextArea.displayName = 'TextArea';
export default TextArea;
