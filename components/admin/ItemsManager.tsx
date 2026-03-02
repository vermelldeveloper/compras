'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

interface Item {
  id: string;
  variantId: string;
  productId: string;
  storeLocationId: string;
  chainId: string;
  brandName: string;
  displayName: {
    es: string;
    pt: string;
  };
  unit: string;
  unitSize: string;
  price: number;
  pricePerUnit: number;
  pricePerUnitLabel: string;
  lastUpdated: string;
  isStoreBrand: boolean;
  inStock: boolean;
  isPromo?: boolean;
  promoPrice?: number;
  promoEndDate?: string;
}

export function ItemsManager() {
  const t = useTranslations();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterChain, setFilterChain] = useState<string>('all');
  const [filterProduct, setFilterProduct] = useState<string>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  // Load items from JSON
  useEffect(() => {
    fetch('/mocks/items.json')
      .then((res) => res.json())
      .then((data) => {
        setItems(data.items);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading items:', err);
        setLoading(false);
      });
  }, []);

  // Get unique chains and products for filters
  const uniqueChains = Array.from(new Set(items.map((item) => item.chainId))).sort();
  const uniqueProducts = Array.from(new Set(items.map((item) => item.productId))).sort();

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      searchTerm === '' ||
      item.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.productId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesChain = filterChain === 'all' || item.chainId === filterChain;
    const matchesProduct = filterProduct === 'all' || item.productId === filterProduct;

    return matchesSearch && matchesChain && matchesProduct;
  });

  // Update item
  const updateItem = (id: string, updates: Partial<Item>) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updates, lastUpdated: new Date().toISOString().split('T')[0] }
          : item
      )
    );
    setHasChanges(true);
  };

  // Download modified JSON
  const downloadJSON = () => {
    const dataStr = JSON.stringify({ items }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `items_${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin text-4xl">⏳</div>
        <span className="ml-3 text-gray-600">Cargando items...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              💰 {t('admin.items.title') || 'Gestión de Items & Precios'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {items.length} items totales • {filteredItems.length} mostrados
            </p>
          </div>

          <button
            onClick={downloadJSON}
            disabled={!hasChanges}
            className={`
              px-4 py-2 rounded-lg font-medium transition-colors min-h-[44px] touch-manipulation
              ${
                hasChanges
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            📥 {t('admin.items.download') || 'Descargar JSON'}
          </button>
        </div>

        {hasChanges && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              ⚠️ {t('admin.items.unsavedChanges') || 'Tienes cambios sin guardar. Descarga el JSON y reemplaza el archivo en /public/mocks/'}
            </p>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔍 {t('admin.items.search') || 'Buscar'}
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('admin.items.searchPlaceholder') || 'Marca, producto, ID...'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Chain Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🏪 {t('admin.items.filterChain') || 'Filtrar por Cadena'}
            </label>
            <select
              value={filterChain}
              onChange={(e) => setFilterChain(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="all">{t('admin.items.allChains') || 'Todas las cadenas'}</option>
              {uniqueChains.map((chain) => (
                <option key={chain} value={chain}>
                  {chain}
                </option>
              ))}
            </select>
          </div>

          {/* Product Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📦 {t('admin.items.filterProduct') || 'Filtrar por Producto'}
            </label>
            <select
              value={filterProduct}
              onChange={(e) => setFilterProduct(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="all">{t('admin.items.allProducts') || 'Todos los productos'}</option>
              {uniqueProducts.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Producto
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Marca
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cadena
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Precio
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Promo
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredItems.map((item) => (
                <ItemRow
                  key={item.id}
                  item={item}
                  isEditing={editingId === item.id}
                  onEdit={(id) => setEditingId(id)}
                  onSave={(id) => setEditingId(null)}
                  onUpdate={updateItem}
                />
              ))}
            </tbody>
          </table>

          {filteredItems.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              😕 {t('admin.items.noResults') || 'No se encontraron items'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Item Row Component
function ItemRow({
  item,
  isEditing,
  onEdit,
  onSave,
  onUpdate,
}: {
  item: Item;
  isEditing: boolean;
  onEdit: (id: string) => void;
  onSave: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Item>) => void;
}) {
  const [price, setPrice] = useState(item.price.toString());
  const [inStock, setInStock] = useState(item.inStock);
  const [isPromo, setIsPromo] = useState(item.isPromo || false);
  const [promoPrice, setPromoPrice] = useState(item.promoPrice?.toString() || '');

  const handleSave = () => {
    const updates: Partial<Item> = {
      price: parseFloat(price),
      inStock,
      isPromo,
    };

    if (isPromo && promoPrice) {
      updates.promoPrice = parseFloat(promoPrice);
    }

    onUpdate(item.id, updates);
    onSave(item.id);
  };

  if (isEditing) {
    return (
      <tr className="bg-purple-50">
        <td className="px-4 py-3 text-sm">
          <div className="font-medium text-gray-900">{item.productId}</div>
          <div className="text-xs text-gray-500">{item.unitSize}</div>
        </td>
        <td className="px-4 py-3 text-sm">
          <div className="font-medium">{item.brandName}</div>
          <div className="text-xs text-gray-500">
            {item.isStoreBrand ? '🏷️ Marca blanca' : '🏢 Marca comercial'}
          </div>
        </td>
        <td className="px-4 py-3 text-sm">
          <div className="font-medium">{item.chainId}</div>
          <div className="text-xs text-gray-500">{item.storeLocationId}</div>
        </td>
        <td className="px-4 py-3">
          <input
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
          />
        </td>
        <td className="px-4 py-3">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="w-5 h-5"
          />
        </td>
        <td className="px-4 py-3">
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={isPromo}
                onChange={(e) => setIsPromo(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-xs">Promo</span>
            </label>
            {isPromo && (
              <input
                type="number"
                step="0.01"
                value={promoPrice}
                onChange={(e) => setPromoPrice(e.target.value)}
                placeholder="Precio promo"
                className="w-24 px-2 py-1 border border-gray-300 rounded text-sm"
              />
            )}
          </div>
        </td>
        <td className="px-4 py-3">
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs"
            >
              ✓
            </button>
            <button
              onClick={() => onSave(item.id)}
              className="px-3 py-1 bg-gray-600 text-white rounded hover:bg-gray-700 text-xs"
            >
              ✗
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3 text-sm">
        <div className="font-medium text-gray-900">{item.productId}</div>
        <div className="text-xs text-gray-500">{item.unitSize}</div>
      </td>
      <td className="px-4 py-3 text-sm">
        <div className="font-medium">{item.brandName}</div>
        <div className="text-xs text-gray-500">
          {item.isStoreBrand ? '🏷️ Marca blanca' : '🏢 Marca comercial'}
        </div>
      </td>
      <td className="px-4 py-3 text-sm">
        <div className="font-medium">{item.chainId}</div>
        <div className="text-xs text-gray-500">{item.storeLocationId}</div>
      </td>
      <td className="px-4 py-3 text-sm">
        <div className="font-bold text-gray-900">€{item.price.toFixed(2)}</div>
        {item.isPromo && item.promoPrice && (
          <div className="text-xs text-green-600 font-medium">
            🏷️ €{item.promoPrice.toFixed(2)}
          </div>
        )}
      </td>
      <td className="px-4 py-3 text-sm">
        {item.inStock ? (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            ✓ Stock
          </span>
        ) : (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            ✗ Agotado
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-sm">
        {item.isPromo ? (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
            🏷️ Promo
          </span>
        ) : (
          <span className="text-gray-400">-</span>
        )}
      </td>
      <td className="px-4 py-3 text-sm">
        <button
          onClick={() => onEdit(item.id)}
          className="px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 text-xs font-medium"
        >
          ✏️ Editar
        </button>
      </td>
    </tr>
  );
}

