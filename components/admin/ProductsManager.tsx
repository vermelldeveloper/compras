'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

interface Product {
  id: string;
  translationKey: string;
  categoryId: string;
  defaultUnit: string;
  synonyms: {
    es: string[];
    pt: string[];
  };
  variants: any[];
}

interface Category {
  id: string;
  translationKey: string;
  iconEmoji: string;
  imageUrl: string;
}

export function ProductsManager() {
  const t = useTranslations();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [hasChanges, setHasChanges] = useState(false);

  // Load catalog
  useEffect(() => {
    fetch('/mocks/catalog.json')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setCategories(data.categories);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading catalog:', err);
        setLoading(false);
      });
  }, []);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory = filterCategory === 'all' || product.categoryId === filterCategory;
    const matchesSearch =
      searchTerm === '' ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.synonyms.es.some((syn) => syn.toLowerCase().includes(searchTerm.toLowerCase())) ||
      product.synonyms.pt.some((syn) => syn.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  // Update product
  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((product) => (product.id === id ? { ...product, ...updates } : product))
    );
    setHasChanges(true);
  };

  // Download modified JSON
  const downloadJSON = () => {
    const dataStr = JSON.stringify({ categories, products }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `catalog_${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin text-4xl">⏳</div>
        <span className="ml-3 text-gray-600">Cargando productos...</span>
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
              📦 {t('admin.products.title') || 'Gestión de Productos'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {products.length} productos • {categories.length} categorías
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
            📥 {t('admin.products.download') || 'Descargar JSON'}
          </button>
        </div>

        {hasChanges && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <p className="text-sm text-yellow-800">
              ⚠️ {t('admin.products.unsavedChanges') || 'Tienes cambios sin guardar. Descarga el JSON y reemplaza el archivo en /public/mocks/'}
            </p>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔍 {t('admin.products.search') || 'Buscar'}
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('admin.products.searchPlaceholder') || 'Nombre, sinónimos...'}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📁 {t('admin.products.filterCategory') || 'Filtrar por Categoría'}
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
            >
              <option value="all">{t('admin.products.allCategories') || 'Todas las categorías'}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.iconEmoji} {cat.id}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => {
          const category = categories.find((c) => c.id === product.categoryId);
          return (
            <ProductCard
              key={product.id}
              product={product}
              category={category}
              isEditing={editingId === product.id}
              onEdit={(id) => setEditingId(id)}
              onSave={(id) => setEditingId(null)}
              onUpdate={updateProduct}
            />
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl">
          😕 {t('admin.products.noResults') || 'No se encontraron productos'}
        </div>
      )}
    </div>
  );
}

// Product Card Component
function ProductCard({
  product,
  category,
  isEditing,
  onEdit,
  onSave,
  onUpdate,
}: {
  product: Product;
  category?: Category;
  isEditing: boolean;
  onEdit: (id: string) => void;
  onSave: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Product>) => void;
}) {
  const [synonymsEs, setSynonymsEs] = useState(product.synonyms.es.join(', '));
  const [synonymsPt, setSynonymsPt] = useState(product.synonyms.pt.join(', '));
  const [defaultUnit, setDefaultUnit] = useState(product.defaultUnit);

  const handleSave = () => {
    const updates: Partial<Product> = {
      synonyms: {
        es: synonymsEs.split(',').map((s) => s.trim()).filter(Boolean),
        pt: synonymsPt.split(',').map((s) => s.trim()).filter(Boolean),
      },
      defaultUnit,
    };

    onUpdate(product.id, updates);
    onSave(product.id);
  };

  if (isEditing) {
    return (
      <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{category?.iconEmoji}</span>
            <div>
              <div className="font-bold text-gray-900">{product.id}</div>
              <div className="text-xs text-gray-500">{category?.id}</div>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Unidad por defecto
          </label>
          <select
            value={defaultUnit}
            onChange={(e) => setDefaultUnit(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="kg">kg</option>
            <option value="l">litros</option>
            <option value="pack">paquete</option>
            <option value="unit">unidad</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            🇪🇸 Sinónimos ES (separados por coma)
          </label>
          <textarea
            value={synonymsEs}
            onChange={(e) => setSynonymsEs(e.target.value)}
            rows={2}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            🇵🇹 Sinónimos PT (separados por coma)
          </label>
          <textarea
            value={synonymsPt}
            onChange={(e) => setSynonymsPt(e.target.value)}
            rows={2}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
        </div>

        <div className="flex space-x-2 pt-2">
          <button
            onClick={handleSave}
            className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium"
          >
            ✓ Guardar
          </button>
          <button
            onClick={() => onSave(product.id)}
            className="flex-1 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 text-sm font-medium"
          >
            ✗ Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">{category?.iconEmoji}</span>
          <div>
            <div className="font-bold text-gray-900">{product.id}</div>
            <div className="text-xs text-gray-500">{category?.id}</div>
          </div>
        </div>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
          {product.defaultUnit}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div>
          <div className="text-xs font-medium text-gray-500 mb-1">🇪🇸 Sinónimos:</div>
          <div className="text-xs text-gray-700">
            {product.synonyms.es.slice(0, 3).join(', ')}
            {product.synonyms.es.length > 3 && '...'}
          </div>
        </div>
        <div>
          <div className="text-xs font-medium text-gray-500 mb-1">🇵🇹 Sinónimos:</div>
          <div className="text-xs text-gray-700">
            {product.synonyms.pt.slice(0, 3).join(', ')}
            {product.synonyms.pt.length > 3 && '...'}
          </div>
        </div>
      </div>

      <button
        onClick={() => onEdit(product.id)}
        className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium transition-colors"
      >
        ✏️ Editar
      </button>
    </div>
  );
}

