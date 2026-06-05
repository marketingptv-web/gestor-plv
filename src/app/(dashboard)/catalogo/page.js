'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, Package, ShoppingCart, Eye, ChevronDown, X, Grid, List } from 'lucide-react';
import { useRouter } from 'next/navigation';
import styles from './catalogo.module.css';

// Mock data for PLV catalog
const MOCK_CATEGORIES = [
  { id: '1', name: 'Cartelería', count: 3 },
  { id: '2', name: 'Vinilos', count: 2 },
  { id: '3', name: 'Flyers', count: 1 },
  { id: '4', name: 'Displays', count: 1 },
  { id: '5', name: 'Roll-up', count: 1 },
  { id: '6', name: 'Merchandising', count: 1 },
  { id: '7', name: 'Material digital', count: 1 },
  { id: '8', name: 'Material exterior', count: 1 },
  { id: '9', name: 'Campañas temporales', count: 1 },
];

const MOCK_ITEMS = [
  {
    id: '1', name: 'Vinilo escaparate PTV Telecom', category: 'Vinilos', categoryId: '2',
    description: 'Vinilo adhesivo para escaparate con imagen corporativa PTV Telecom. Incluye logo y claim principal.',
    image_url: null, material_type: 'Vinilo adhesivo', format: 'Personalizado',
    width_cm: 120, height_cm: 80, stock_available: 45, stock_total: 50, stock_minimum: 10,
    status: 'active', campaign_name: null, requires_previous_image: true,
    requires_measurements: true, requires_final_image: true, max_quantity_per_request: 3,
  },
  {
    id: '2', name: 'Cartel fibra + móvil', category: 'Cartelería', categoryId: '1',
    description: 'Cartel promocional de servicios combinados de fibra óptica y móvil PTV Telecom. Formato A3.',
    image_url: null, material_type: 'Cartel impreso', format: 'A3',
    width_cm: 29.7, height_cm: 42, stock_available: 180, stock_total: 200, stock_minimum: 30,
    status: 'active', campaign_name: null, requires_previous_image: false,
    requires_measurements: false, requires_final_image: false, max_quantity_per_request: 20,
  },
  {
    id: '3', name: 'Flyer servicios PTV', category: 'Flyers', categoryId: '3',
    description: 'Flyer informativo con todos los servicios de PTV Telecom: fibra, móvil, fijo y TV.',
    image_url: null, material_type: 'Flyer papel', format: 'A5',
    width_cm: 14.8, height_cm: 21, stock_available: 4500, stock_total: 5000, stock_minimum: 500,
    status: 'active', campaign_name: null, requires_previous_image: false,
    requires_measurements: false, requires_final_image: false, max_quantity_per_request: 500,
  },
  {
    id: '4', name: 'Roll-up corporativo PTV', category: 'Roll-up', categoryId: '5',
    description: 'Roll-up corporativo 85x200cm con imagen de marca PTV Telecom. Incluye estructura y funda.',
    image_url: null, material_type: 'Roll-up', format: '85x200cm',
    width_cm: 85, height_cm: 200, stock_available: 25, stock_total: 30, stock_minimum: 5,
    status: 'active', campaign_name: null, requires_previous_image: true,
    requires_measurements: false, requires_final_image: true, max_quantity_per_request: 2,
  },
  {
    id: '5', name: 'Display mostrador PTV', category: 'Displays', categoryId: '4',
    description: 'Display de sobremesa para mostrador con información de tarifas y servicios PTV.',
    image_url: null, material_type: 'Display cartón', format: 'A4 vertical',
    width_cm: 21, height_cm: 30, stock_available: 60, stock_total: 75, stock_minimum: 15,
    status: 'active', campaign_name: null, requires_previous_image: false,
    requires_measurements: false, requires_final_image: false, max_quantity_per_request: 5,
  },
  {
    id: '6', name: 'Cartel Zapi TV', category: 'Cartelería', categoryId: '1',
    description: 'Cartel promocional del servicio de televisión Zapi TV con +120 canales.',
    image_url: null, material_type: 'Cartel impreso', format: 'A2',
    width_cm: 42, height_cm: 59.4, stock_available: 120, stock_total: 150, stock_minimum: 20,
    status: 'active', campaign_name: 'Zapi TV 2026', requires_previous_image: false,
    requires_measurements: false, requires_final_image: false, max_quantity_per_request: 10,
  },
  {
    id: '7', name: 'Kit campaña verano 2026', category: 'Campañas temporales', categoryId: '9',
    description: 'Kit completo de material para campaña de verano: incluye cartel, flyers y display.',
    image_url: null, material_type: 'Kit mixto', format: 'Varios',
    width_cm: null, height_cm: null, stock_available: 35, stock_total: 40, stock_minimum: 5,
    status: 'active', campaign_name: 'Verano 2026', requires_previous_image: false,
    requires_measurements: false, requires_final_image: true, max_quantity_per_request: 2,
  },
  {
    id: '8', name: 'Creatividad digital WhatsApp', category: 'Material digital', categoryId: '7',
    description: 'Creatividad digital optimizada para envío por WhatsApp con promociones PTV.',
    image_url: null, material_type: 'Digital', format: '1080x1080px',
    width_cm: null, height_cm: null, stock_available: 999, stock_total: 999, stock_minimum: 0,
    status: 'active', campaign_name: null, requires_previous_image: false,
    requires_measurements: false, requires_final_image: false, max_quantity_per_request: 1,
  },
  {
    id: '9', name: 'Adhesivo puerta PTV', category: 'Material exterior', categoryId: '8',
    description: 'Adhesivo para puerta de entrada del establecimiento con logo PTV Telecom.',
    image_url: null, material_type: 'Adhesivo vinílico', format: '15x15cm',
    width_cm: 15, height_cm: 15, stock_available: 90, stock_total: 100, stock_minimum: 20,
    status: 'active', campaign_name: null, requires_previous_image: true,
    requires_measurements: false, requires_final_image: true, max_quantity_per_request: 5,
  },
  {
    id: '10', name: 'Pack bienvenida distribuidor', category: 'Merchandising', categoryId: '6',
    description: 'Pack de bienvenida para nuevos distribuidores con material corporativo, carpeta, bolígrafos y guía.',
    image_url: null, material_type: 'Pack merchandising', format: 'Caja',
    width_cm: null, height_cm: null, stock_available: 8, stock_total: 25, stock_minimum: 5,
    status: 'active', campaign_name: null, requires_previous_image: false,
    requires_measurements: false, requires_final_image: true, max_quantity_per_request: 1,
  },
];

const STATUS_MAP = {
  active: { label: 'Activo', className: 'statusActive' },
  inactive: { label: 'Inactivo', className: 'statusInactive' },
  out_of_stock: { label: 'Agotado', className: 'statusOutOfStock' },
  discontinued: { label: 'Descatalogado', className: 'statusDiscontinued' },
};

export default function CatalogoPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    return MOCK_ITEMS.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.categoryId === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedStatus]);

  const getStockLevel = (item) => {
    if (item.stock_available <= 0) return 'empty';
    if (item.stock_available <= item.stock_minimum) return 'low';
    if (item.stock_available <= item.stock_minimum * 2) return 'medium';
    return 'good';
  };

  const getStockPercentage = (item) => {
    if (item.stock_total === 0) return 0;
    return Math.round((item.stock_available / item.stock_total) * 100);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Catálogo PLV</h1>
          <p className={styles.subtitle}>{filteredItems.length} materiales disponibles</p>
        </div>
        <div className={styles.headerActions}>
          <div className={styles.viewToggle}>
            <button
              className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
              onClick={() => setViewMode('grid')}
              title="Vista cuadrícula"
            >
              <Grid size={18} />
            </button>
            <button
              className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewBtnActive : ''}`}
              onClick={() => setViewMode('list')}
              title="Vista lista"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className={styles.toolbar}>
        <div className={styles.searchWrapper}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Buscar material por nombre o descripción..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          {searchQuery && (
            <button className={styles.clearSearch} onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>
        <button
          className={`${styles.filterToggle} ${showFilters ? styles.filterToggleActive : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filtros
          <ChevronDown size={16} className={showFilters ? styles.chevronRotated : ''} />
        </button>
      </div>

      {showFilters && (
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Categoría</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="all">Todas las categorías</option>
              {MOCK_CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name} ({cat.count})</option>
              ))}
            </select>
          </div>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Estado</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={styles.filterSelect}
            >
              <option value="all">Todos los estados</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
              <option value="out_of_stock">Agotado</option>
              <option value="discontinued">Descatalogado</option>
            </select>
          </div>
          {(selectedCategory !== 'all' || selectedStatus !== 'all') && (
            <button
              className={styles.clearFilters}
              onClick={() => { setSelectedCategory('all'); setSelectedStatus('all'); }}
            >
              Limpiar filtros
            </button>
          )}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className={styles.emptyState}>
          <Package size={48} />
          <h3>No se encontraron materiales</h3>
          <p>Intenta cambiar los filtros o el término de búsqueda</p>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? styles.grid : styles.list}>
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className={`${styles.card} ${viewMode === 'list' ? styles.cardList : ''}`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={styles.cardImage}>
                <div className={styles.cardImagePlaceholder}>
                  <Package size={32} />
                  <span>{item.category}</span>
                </div>
                <div className={styles.cardBadges}>
                  <span className={`${styles.statusBadge} ${styles[STATUS_MAP[item.status]?.className]}`}>
                    {STATUS_MAP[item.status]?.label}
                  </span>
                  {item.campaign_name && (
                    <span className={styles.campaignBadge}>{item.campaign_name}</span>
                  )}
                </div>
                {item.requires_previous_image && (
                  <div className={styles.requiresBadge} title="Requiere foto previa">📷</div>
                )}
              </div>

              <div className={styles.cardBody}>
                <span className={styles.cardCategory}>{item.category}</span>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <p className={styles.cardDescription}>{item.description}</p>

                {item.format && (
                  <div className={styles.cardMeta}>
                    <span className={styles.metaItem}>📐 {item.format}</span>
                    {item.width_cm && item.height_cm && (
                      <span className={styles.metaItem}>📏 {item.width_cm}×{item.height_cm} cm</span>
                    )}
                  </div>
                )}

                <div className={styles.stockSection}>
                  <div className={styles.stockHeader}>
                    <span className={styles.stockLabel}>Stock</span>
                    <span className={`${styles.stockValue} ${styles[`stock${getStockLevel(item).charAt(0).toUpperCase() + getStockLevel(item).slice(1)}`]}`}>
                      {item.material_type === 'Digital' ? '∞' : item.stock_available} disponibles
                    </span>
                  </div>
                  {item.material_type !== 'Digital' && (
                    <div className={styles.stockBar}>
                      <div
                        className={`${styles.stockBarFill} ${styles[`stockBar${getStockLevel(item).charAt(0).toUpperCase() + getStockLevel(item).slice(1)}`]}`}
                        style={{ width: `${getStockPercentage(item)}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className={styles.cardActions}>
                <button
                  className={styles.btnView}
                  onClick={() => router.push(`/catalogo/${item.id}`)}
                >
                  <Eye size={16} />
                  Ver detalle
                </button>
                <button
                  className={styles.btnRequest}
                  disabled={item.status !== 'active' || item.stock_available <= 0}
                  onClick={() => router.push(`/nueva-solicitud?material=${item.id}`)}
                >
                  <ShoppingCart size={16} />
                  Solicitar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
