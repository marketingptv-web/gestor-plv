/* ============================================================
   UTILITY FUNCTIONS
   Gestor PLV Distribución - PTV Telecom
   ============================================================ */

import { REQUEST_STATUSES, INCIDENT_STATUSES, PRIORITIES } from './constants';

/**
 * Format a date to Spanish locale: dd/mm/yyyy
 * @param {Date|string} date
 * @returns {string}
 */
export function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Format a date to Spanish locale: dd/mm/yyyy HH:mm
 * @param {Date|string} date
 * @returns {string}
 */
export function formatDateTime(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Format relative time in Spanish
 * @param {Date|string} date
 * @returns {string}
 */
export function formatRelativeTime(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  const now = new Date();
  const diffMs = now - d;
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffSeconds < 60) return 'hace un momento';
  if (diffMinutes === 1) return 'hace 1 minuto';
  if (diffMinutes < 60) return `hace ${diffMinutes} minutos`;
  if (diffHours === 1) return 'hace 1 hora';
  if (diffHours < 24) return `hace ${diffHours} horas`;
  if (diffDays === 1) return 'ayer';
  if (diffDays < 7) return `hace ${diffDays} días`;
  if (diffWeeks === 1) return 'hace 1 semana';
  if (diffWeeks < 4) return `hace ${diffWeeks} semanas`;
  if (diffMonths === 1) return 'hace 1 mes';
  if (diffMonths < 12) return `hace ${diffMonths} meses`;

  return formatDate(date);
}

/**
 * Get the Spanish label for a request status
 * @param {string} status
 * @returns {string}
 */
export function getStatusLabel(status) {
  const found = REQUEST_STATUSES.find((s) => s.value === status);
  return found ? found.label : status;
}

/**
 * Get the color config for a request status
 * @param {string} status
 * @returns {{ color: string, bgColor: string, textColor: string }}
 */
export function getStatusColor(status) {
  const found = REQUEST_STATUSES.find((s) => s.value === status);
  return found
    ? { color: found.color, bgColor: found.bgColor, textColor: found.textColor }
    : { color: '#6B7280', bgColor: '#F3F4F6', textColor: '#374151' };
}

/**
 * Get the Spanish label for an incident status
 * @param {string} status
 * @returns {string}
 */
export function getIncidentStatusLabel(status) {
  const found = INCIDENT_STATUSES.find((s) => s.value === status);
  return found ? found.label : status;
}

/**
 * Get the Spanish label for a priority
 * @param {string} priority
 * @returns {string}
 */
export function getPriorityLabel(priority) {
  const found = PRIORITIES.find((p) => p.value === priority);
  return found ? found.label : priority;
}

/**
 * Get initials from a full name
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name) {
  if (!name) return '';
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Generate a request code: PLV-YYYY-NNNN
 * @returns {string}
 */
export function generateRequestCode() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PLV-${year}-${random}`;
}

/**
 * Generate an incident code: INC-YYYY-NNNN
 * @returns {string}
 */
export function generateIncidentCode() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `INC-${year}-${random}`;
}

/**
 * Truncate text with ellipsis
 * @param {string} text
 * @param {number} maxLength
 * @returns {string}
 */
export function truncateText(text, maxLength = 100) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '...';
}

/**
 * Join class names, filtering out falsy values
 * @param  {...any} args
 * @returns {string}
 */
export function classNames(...args) {
  return args
    .flat()
    .filter(Boolean)
    .join(' ');
}

/**
 * Format amount as EUR currency
 * @param {number} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  if (amount == null || isNaN(amount)) return '';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

/**
 * Debounce a function
 * @param {Function} fn
 * @param {number} delay - Delay in milliseconds
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}
