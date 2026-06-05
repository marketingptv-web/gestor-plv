'use client';

import React, { useState, useRef } from 'react';
import { UploadCloud, X, Image as ImageIcon, CheckCircle, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import styles from './ImageUploader.module.css';

export default function ImageUploader({
  onUpload,
  onRemove,
  maxFiles = 5,
  maxSizeBytes = 5242880, // 5MB default
  imageType = 'general',
  existingImages = [],
  className = '',
  label = 'Subir imágenes',
  helperText = 'Formatos soportados: JPG, PNG, WEBP (Máx. 5MB)'
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateFiles = (files) => {
    setError('');
    
    if (existingImages.length + files.length > maxFiles) {
      setError(`Máximo ${maxFiles} imágenes permitidas.`);
      return [];
    }

    const validFiles = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) {
        setError('Solo se permiten archivos de imagen.');
        continue;
      }
      if (file.size > maxSizeBytes) {
        setError(`La imagen "${file.name}" supera el tamaño máximo permitido.`);
        continue;
      }
      validFiles.push(file);
    }
    return validFiles;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const validFiles = validateFiles(e.dataTransfer.files);
      if (validFiles.length > 0 && onUpload) {
        onUpload(validFiles);
      }
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles = validateFiles(e.target.files);
      if (validFiles.length > 0 && onUpload) {
        onUpload(validFiles);
      }
    }
    // Reset input so same file can be selected again if removed
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className={`${styles.container} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      
      <div 
        className={`${styles.dropzone} ${isDragging ? styles.dragging : ''} ${existingImages.length >= maxFiles ? styles.disabled : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => existingImages.length < maxFiles && fileInputRef.current?.click()}
      >
        <UploadCloud size={32} className={styles.uploadIcon} />
        <div className={styles.dropzoneText}>
          <span className={styles.primaryText}>Haz clic para seleccionar</span> o arrastra las imágenes aquí
        </div>
        <div className={styles.helperText}>{helperText}</div>
        
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/*"
          multiple
          className={styles.hiddenInput}
          disabled={existingImages.length >= maxFiles}
        />
      </div>
      
      {error && (
        <div className={styles.errorContainer}>
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {existingImages.length > 0 && (
        <div className={styles.previewContainer}>
          <h4 className={styles.previewTitle}>
            Imágenes subidas ({existingImages.length}/{maxFiles})
          </h4>
          <div className={styles.previewGrid}>
            {existingImages.map((img, idx) => (
              <div key={idx} className={styles.previewItem}>
                {img.url ? (
                  <div className={styles.imageWrapper}>
                    {/* Note: In a real app we might use regular img tag for local objects to avoid Next.js Image optimization errors on blob URLs */}
                    <img src={img.url} alt={`Preview ${idx}`} className={styles.previewImage} />
                  </div>
                ) : (
                  <div className={styles.imagePlaceholder}>
                    <ImageIcon size={24} />
                  </div>
                )}
                
                {onRemove && (
                  <button 
                    type="button"
                    className={styles.removeBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(idx);
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
                
                {img.status === 'uploading' && (
                  <div className={styles.uploadOverlay}>
                    <div className={styles.spinner}></div>
                  </div>
                )}
                
                {img.status === 'success' && (
                  <div className={styles.successBadge}>
                    <CheckCircle size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
