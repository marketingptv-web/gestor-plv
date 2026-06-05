'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShoppingCart, ArrowRight, ArrowLeft, CheckCircle, Package, Store, Image as ImageIcon } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import TextArea from '@/components/ui/TextArea';
import Card from '@/components/ui/Card';
import ImageUploader from '@/components/ui/ImageUploader';
import { REQUEST_TYPES, REQUEST_TYPE_LABELS } from '@/lib/constants';
import styles from './nueva-solicitud.module.css';

// Mock data
const MOCK_STORES = [
  { value: '1', label: 'Telefonía García - Valencia' },
  { value: '2', label: 'Comunicaciones del Sur - Sevilla' },
  { value: '3', label: 'TeleMadrid Store - Madrid' },
  { value: '4', label: 'Conecta Barcelona - Barcelona' },
  { value: '5', label: 'Telecom Norte - Bilbao' },
];

const MOCK_CATALOG = [
  { id: '1', name: 'Vinilo escaparate PTV Telecom', stock: 45, max: 3, requires_previous_image: true, requires_measurements: true },
  { id: '2', name: 'Cartel fibra + móvil', stock: 180, max: 20 },
  { id: '3', name: 'Flyer servicios PTV', stock: 4500, max: 500 },
  { id: '4', name: 'Roll-up corporativo PTV', stock: 25, max: 2, requires_previous_image: true },
  { id: '5', name: 'Display mostrador PTV', stock: 60, max: 5 },
];

const STEPS = [
  { id: 1, title: 'Datos Generales', icon: Store },
  { id: 2, title: 'Materiales', icon: Package },
  { id: 3, title: 'Fotos y Medidas', icon: ImageIcon },
  { id: 4, title: 'Revisión', icon: CheckCircle },
];

export default function NuevaSolicitudPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialMaterialId = searchParams.get('material');

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    store_id: '',
    request_type: '',
    reason: '',
    priority: 'medium',
    desired_delivery_date: '',
    observations: '',
    items: initialMaterialId ? [{ id: initialMaterialId, quantity: 1 }] : [],
    images: [],
    measurements: {}
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Computed state
  const selectedItemsDetails = formData.items.map(item => {
    const catalogItem = MOCK_CATALOG.find(c => c.id === item.id);
    return { ...item, ...catalogItem };
  });

  const requiresImages = selectedItemsDetails.some(item => item.requires_previous_image);
  const requiresMeasurements = selectedItemsDetails.some(item => item.requires_measurements);

  const handleNext = () => {
    // Validate current step
    let stepErrors = {};
    if (currentStep === 1) {
      if (!formData.store_id) stepErrors.store_id = 'El establecimiento es obligatorio';
      if (!formData.request_type) stepErrors.request_type = 'El tipo de solicitud es obligatorio';
      if (!formData.reason) stepErrors.reason = 'El motivo es obligatorio';
    } else if (currentStep === 2) {
      if (formData.items.length === 0) {
        stepErrors.items = 'Debes añadir al menos un material';
      } else {
        const invalidItems = formData.items.filter(item => item.quantity <= 0);
        if (invalidItems.length > 0) stepErrors.items = 'Las cantidades deben ser mayores a 0';
      }
    } else if (currentStep === 3) {
      if (requiresImages && formData.images.length === 0) {
        stepErrors.images = 'Debes subir al menos una foto del estado actual';
      }
      if (requiresMeasurements) {
        // Simple validation for measurements
        selectedItemsDetails.forEach(item => {
          if (item.requires_measurements) {
            if (!formData.measurements[`${item.id}_width`] || !formData.measurements[`${item.id}_height`]) {
              stepErrors.measurements = 'Faltan medidas para algunos materiales';
            }
          }
        });
      }
    }

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setErrors({});
    setCurrentStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/mis-solicitudes?success=true');
    }, 1500);
  };

  const handleAddItem = (materialId) => {
    if (!materialId) return;
    
    // Check if already added
    if (formData.items.some(item => item.id === materialId)) return;
    
    setFormData({
      ...formData,
      items: [...formData.items, { id: materialId, quantity: 1 }]
    });
    setErrors({ ...errors, items: null });
  };

  const handleUpdateItemQuantity = (id, quantity) => {
    const itemInfo = MOCK_CATALOG.find(c => c.id === id);
    let newQuantity = parseInt(quantity, 10);
    
    if (isNaN(newQuantity) || newQuantity < 1) newQuantity = 1;
    if (itemInfo && newQuantity > itemInfo.max) newQuantity = itemInfo.max;

    setFormData({
      ...formData,
      items: formData.items.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    });
  };

  const handleRemoveItem = (id) => {
    setFormData({
      ...formData,
      items: formData.items.filter(item => item.id !== id)
    });
  };

  const handleUploadImages = (files) => {
    // Mock file upload
    const newImages = Array.from(files).map(file => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      status: 'success'
    }));
    
    setFormData({
      ...formData,
      images: [...formData.images, ...newImages]
    });
    setErrors({ ...errors, images: null });
  };

  const handleRemoveImage = (index) => {
    const newImages = [...formData.images];
    URL.revokeObjectURL(newImages[index].url);
    newImages.splice(index, 1);
    setFormData({ ...formData, images: newImages });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Nueva Solicitud PLV</h1>
        <p className={styles.subtitle}>Completa los datos para solicitar material para un distribuidor</p>
      </div>

      <div className={styles.stepperContainer}>
        <div className={styles.stepper}>
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            
            return (
              <React.Fragment key={step.id}>
                <div className={`${styles.step} ${isCompleted ? styles.stepCompleted : ''} ${isCurrent ? styles.stepCurrent : ''}`}>
                  <div className={styles.stepIcon}>
                    {isCompleted ? <CheckCircle size={20} /> : <Icon size={20} />}
                  </div>
                  <span className={styles.stepLabel}>{step.title}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`${styles.stepConnector} ${isCompleted ? styles.stepConnectorActive : ''}`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className={styles.formContainer}>
        {currentStep === 1 && (
          <Card title="Datos Generales" padding="large" className={styles.formCard}>
            <div className={styles.formGrid}>
              <Select
                label="Establecimiento"
                required
                options={MOCK_STORES}
                value={formData.store_id}
                onChange={(e) => setFormData({...formData, store_id: e.target.value})}
                error={errors.store_id}
                placeholder="Selecciona un distribuidor..."
                className={styles.fullWidth}
              />
              
              <Select
                label="Tipo de solicitud"
                required
                options={Object.entries(REQUEST_TYPE_LABELS).map(([k, v]) => ({ value: k, label: v }))}
                value={formData.request_type}
                onChange={(e) => setFormData({...formData, request_type: e.target.value})}
                error={errors.request_type}
                placeholder="Selecciona el motivo principal..."
                className={styles.halfWidth}
              />
              
              <Select
                label="Prioridad"
                options={[
                  { value: 'low', label: 'Baja' },
                  { value: 'medium', label: 'Media' },
                  { value: 'high', label: 'Alta (Urgente)' },
                ]}
                value={formData.priority}
                onChange={(e) => setFormData({...formData, priority: e.target.value})}
                className={styles.halfWidth}
              />

              <Input
                label="Fecha de entrega deseada"
                type="date"
                value={formData.desired_delivery_date}
                onChange={(e) => setFormData({...formData, desired_delivery_date: e.target.value})}
                helperText="Opcional. Intentaremos ajustarnos a esta fecha."
                className={styles.halfWidth}
              />

              <TextArea
                label="Motivo detallado"
                required
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                error={errors.reason}
                placeholder="Explica brevemente por qué se necesita este material..."
                className={styles.fullWidth}
                maxLength={500}
              />
            </div>
          </Card>
        )}

        {currentStep === 2 && (
          <Card title="Selección de Materiales" padding="large" className={styles.formCard}>
            <div className={styles.materialSelector}>
              <Select
                options={MOCK_CATALOG.filter(c => !formData.items.some(i => i.id === c.id)).map(c => ({
                  value: c.id, label: `${c.name} (Stock: ${c.stock})`
                }))}
                placeholder="Añadir material al listado..."
                onChange={(e) => {
                  handleAddItem(e.target.value);
                  e.target.value = ''; // Reset select
                }}
              />
            </div>
            
            {errors.items && <div className={styles.errorMessage}>{errors.items}</div>}
            
            <div className={styles.selectedItemsList}>
              {formData.items.length === 0 ? (
                <div className={styles.emptyItems}>
                  <ShoppingCart size={48} className={styles.emptyItemsIcon} />
                  <p>No has añadido ningún material aún.</p>
                </div>
              ) : (
                selectedItemsDetails.map((item, index) => (
                  <div key={item.id} className={styles.selectedItem}>
                    <div className={styles.itemInfo}>
                      <h4>{item.name}</h4>
                      <p>
                        {item.requires_previous_image && <span className={styles.itemBadgeWarning}>Requiere foto</span>}
                        {item.requires_measurements && <span className={styles.itemBadgeInfo}>Requiere medidas</span>}
                        <span className={styles.itemStockText}>Stock disponible: {item.stock}</span>
                      </p>
                    </div>
                    <div className={styles.itemActions}>
                      <div className={styles.quantityControl}>
                        <button type="button" onClick={() => handleUpdateItemQuantity(item.id, item.quantity - 1)}>-</button>
                        <input 
                          type="number" 
                          value={item.quantity} 
                          onChange={(e) => handleUpdateItemQuantity(item.id, e.target.value)}
                          min="1"
                          max={item.max}
                        />
                        <button type="button" onClick={() => handleUpdateItemQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <span className={styles.maxInfo}>Máx. {item.max}</span>
                      <button 
                        type="button" 
                        className={styles.btnRemoveItem}
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}

        {currentStep === 3 && (
          <Card title="Fotos y Medidas" padding="large" className={styles.formCard}>
            {!requiresImages && !requiresMeasurements ? (
              <div className={styles.emptyStateContainer}>
                <CheckCircle size={48} className={styles.successIcon} />
                <h3>No se requiere información adicional</h3>
                <p>Los materiales seleccionados no requieren fotos previas ni medidas personalizadas.</p>
              </div>
            ) : (
              <div className={styles.requirementsGrid}>
                {requiresImages && (
                  <div className={styles.requirementSection}>
                    <h3 className={styles.sectionTitle}>
                      <ImageIcon size={20} /> Fotografías del estado actual
                    </h3>
                    <p className={styles.sectionDesc}>Sube fotos del escaparate o interior donde se colocará el material para que el equipo de diseño pueda adaptarlo correctamente.</p>
                    <ImageUploader 
                      onUpload={handleUploadImages}
                      onRemove={handleRemoveImage}
                      existingImages={formData.images}
                      maxFiles={5}
                      label="Fotos del establecimiento"
                    />
                    {errors.images && <p className={styles.errorMessage}>{errors.images}</p>}
                  </div>
                )}

                {requiresMeasurements && (
                  <div className={styles.requirementSection}>
                    <h3 className={styles.sectionTitle}>
                      <Store size={20} /> Medidas requeridas
                    </h3>
                    <p className={styles.sectionDesc}>Introduce las medidas exactas del espacio disponible para cada material personalizado.</p>
                    
                    {errors.measurements && <p className={styles.errorMessage}>{errors.measurements}</p>}

                    <div className={styles.measurementsList}>
                      {selectedItemsDetails.filter(i => i.requires_measurements).map(item => (
                        <div key={`meas-${item.id}`} className={styles.measurementItem}>
                          <h4>{item.name}</h4>
                          <div className={styles.measurementInputs}>
                            <Input 
                              label="Ancho (cm)"
                              type="number"
                              placeholder="Ej: 120"
                              value={formData.measurements[`${item.id}_width`] || ''}
                              onChange={(e) => setFormData({
                                ...formData, 
                                measurements: { ...formData.measurements, [`${item.id}_width`]: e.target.value }
                              })}
                            />
                            <span className={styles.measureX}>×</span>
                            <Input 
                              label="Alto (cm)"
                              type="number"
                              placeholder="Ej: 80"
                              value={formData.measurements[`${item.id}_height`] || ''}
                              onChange={(e) => setFormData({
                                ...formData, 
                                measurements: { ...formData.measurements, [`${item.id}_height`]: e.target.value }
                              })}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>
        )}

        {currentStep === 4 && (
          <Card title="Revisión de Solicitud" padding="large" className={styles.formCard}>
            <div className={styles.reviewSection}>
              <div className={styles.reviewHeader}>
                <h3>Datos Generales</h3>
                <button type="button" className={styles.btnEdit} onClick={() => setCurrentStep(1)}>Editar</button>
              </div>
              <div className={styles.reviewGrid}>
                <div className={styles.reviewItem}>
                  <span className={styles.reviewLabel}>Establecimiento</span>
                  <span className={styles.reviewValue}>{MOCK_STORES.find(s => s.value === formData.store_id)?.label}</span>
                </div>
                <div className={styles.reviewItem}>
                  <span className={styles.reviewLabel}>Tipo</span>
                  <span className={styles.reviewValue}>{REQUEST_TYPE_LABELS[formData.request_type]}</span>
                </div>
                <div className={styles.reviewItem}>
                  <span className={styles.reviewLabel}>Prioridad</span>
                  <span className={styles.reviewValue}>{formData.priority === 'high' ? 'Alta' : formData.priority === 'medium' ? 'Media' : 'Baja'}</span>
                </div>
                <div className={styles.reviewItem}>
                  <span className={styles.reviewLabel}>Motivo</span>
                  <span className={styles.reviewValue}>{formData.reason}</span>
                </div>
              </div>
            </div>

            <div className={styles.reviewSection}>
              <div className={styles.reviewHeader}>
                <h3>Materiales ({formData.items.length})</h3>
                <button type="button" className={styles.btnEdit} onClick={() => setCurrentStep(2)}>Editar</button>
              </div>
              <table className={styles.reviewTable}>
                <thead>
                  <tr>
                    <th>Material</th>
                    <th style={{ textAlign: 'center' }}>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedItemsDetails.map(item => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td style={{ textAlign: 'center' }}>{item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {(requiresImages || requiresMeasurements) && (
              <div className={styles.reviewSection}>
                <div className={styles.reviewHeader}>
                  <h3>Información Adicional</h3>
                  <button type="button" className={styles.btnEdit} onClick={() => setCurrentStep(3)}>Editar</button>
                </div>
                <div className={styles.reviewGrid}>
                  {requiresImages && (
                    <div className={styles.reviewItem}>
                      <span className={styles.reviewLabel}>Fotos subidas</span>
                      <span className={styles.reviewValue}>{formData.images.length} imágenes adjuntas</span>
                    </div>
                  )}
                  {requiresMeasurements && (
                    <div className={styles.reviewItem}>
                      <span className={styles.reviewLabel}>Medidas proporcionadas</span>
                      <span className={styles.reviewValue}>Completadas</span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <TextArea
              label="Observaciones adicionales (Opcional)"
              placeholder="Añade cualquier comentario extra para el equipo..."
              value={formData.observations}
              onChange={(e) => setFormData({...formData, observations: e.target.value})}
              className={styles.mt4}
            />
          </Card>
        )}

        <div className={styles.formActions}>
          {currentStep > 1 ? (
            <Button variant="outline" icon={ArrowLeft} onClick={handlePrev} disabled={isSubmitting}>
              Volver
            </Button>
          ) : (
            <div></div> // Empty div for spacing if no back button
          )}
          
          {currentStep < STEPS.length ? (
            <Button variant="primary" icon={ArrowRight} iconPosition="right" onClick={handleNext}>
              Siguiente paso
            </Button>
          ) : (
            <Button variant="accent" icon={CheckCircle} onClick={handleSubmit} loading={isSubmitting}>
              Enviar Solicitud
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
