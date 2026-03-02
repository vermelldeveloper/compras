'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import type { Product, Category, Price } from '@/lib/types';
import { useCartStore } from '@/store/cart-store';
import { CategoryBar } from './CategoryBar';

interface ProductSearchProps {
  products: Product[];
  categories: Category[];
  prices: Price[];
}

export function ProductSearch({ products, categories, prices }: ProductSearchProps) {
  const t = useTranslations();
  const locale = useLocale() as 'es' | 'pt';
  const [query, setQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedQuantity, setSelectedQuantity] = useState<Record<string, number>>({});
  const addItem = useCartStore((state) => state.addItem);

  // Filter products by search query and category
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategoryId) {
      filtered = filtered.filter((p) => p.categoryId === selectedCategoryId);
    }

    // Filter by search query
    if (query.trim()) {
      const lowerQuery = query.toLowerCase().trim();
      filtered = filtered.filter((product) => {
        const synonyms = product.synonyms[locale] || [];
        return synonyms.some((synonym) =>
          synonym.toLowerCase().includes(lowerQuery)
        );
      });
    }

    return filtered;
  }, [query, products, locale, selectedCategoryId]);

  // Group by category
  const groupedResults = useMemo(() => {
    // Don't show results if no search query and no category selected
    if (!query.trim() && !selectedCategoryId) return [];

    const grouped = new Map<string, Product[]>();

    filteredProducts.forEach((product) => {
      const existing = grouped.get(product.categoryId) || [];
      existing.push(product);
      grouped.set(product.categoryId, existing);
    });

    return Array.from(grouped.entries()).map(([categoryId, prods]) => {
      const category = categories.find((c) => c.id === categoryId);
      return {
        category,
        products: prods,
      };
    });
  }, [filteredProducts, categories, query, selectedCategoryId]);

  // Get cheapest variant for a product
  const getCheapestVariant = (productId: string): Price | null => {
    const productPrices = prices.filter((p) => p.productId === productId);
    if (productPrices.length === 0) return null;

    return productPrices.sort((a, b) => {
      if (a.price === b.price) {
        return a.isStoreBrand ? -1 : 1;
      }
      return a.price - b.price;
    })[0];
  };

  const handleAdd = (product: Product) => {
    const quantity = selectedQuantity[product.id] || 1;
    const cheapestVariant = getCheapestVariant(product.id);

    if (!cheapestVariant) {
      alert(t('common.notAvailable'));
      return;
    }

    addItem({
      productId: product.id,
      variantId: cheapestVariant.variantId,
      quantity,
      unit: product.defaultUnit,
    });

    // Reset quantity
    setSelectedQuantity((prev) => ({ ...prev, [product.id]: 1 }));
    // Clear search if using search (not category)
    if (query.trim()) {
      setQuery('');
    }
  };

  const getQuantity = (productId: string) => {
    return selectedQuantity[productId] || 1;
  };

  const setQuantity = (productId: string, value: number) => {
    setSelectedQuantity((prev) => ({ ...prev, [productId]: Math.max(0.1, value) }));
  };

  // Get selected category name
  const selectedCategory = categories.find(c => c.id === selectedCategoryId);

  return (
    <div className="space-y-0">
      {/* Search Input - Always on top */}
      <div className="bg-white p-3 sm:p-4 border-b border-gray-200 sticky top-14 sm:top-16 z-30 shadow-sm">
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Back Button - Show when category is selected */}
          {selectedCategoryId && (
            <button
              onClick={() => {
                setSelectedCategoryId(null);
                setQuery('');
              }}
              className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors flex-shrink-0"
              aria-label="Volver"
            >
              <span className="text-xl sm:text-2xl">←</span>
            </button>
          )}

          <div className="relative flex-1">
            <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
              🔍
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
              className="w-full pl-10 sm:pl-12 pr-10 py-3 sm:py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm sm:text-base shadow-sm"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-2xl font-light"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Breadcrumb - Show when category is selected */}
        {selectedCategory && (
          <div className="mt-3 flex items-center space-x-2 text-sm">
            <span className="text-2xl">{selectedCategory.iconEmoji}</span>
            <span className="font-semibold text-gray-900">
              {t(selectedCategory.translationKey)}
            </span>
          </div>
        )}
      </div>

      {/* Category Bar Grid - Only show when no category is selected */}
      {!selectedCategoryId && !query && (
        <>
          <CategoryBar
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
          {/* Welcome Message */}
          <div className="mt-8 text-center px-4">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {t('home.title')}
            </h2>
            <p className="text-gray-600">
              Selecciona una categoría para comenzar
            </p>
          </div>
        </>
      )}

      {/* Results */}
      {(query || selectedCategoryId) && (
        <div className="mt-4 bg-white border border-gray-200 rounded-xl shadow-lg max-h-[60vh] overflow-y-auto">
          {groupedResults.length === 0 ? (
            <div className="p-8 sm:p-12 text-center text-gray-500">
              <div className="text-5xl sm:text-6xl mb-4">🔍</div>
              <p className="text-base sm:text-lg font-medium">No se encontraron productos</p>
              <p className="text-sm text-gray-400 mt-2">Intenta con otro término de búsqueda</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {groupedResults.map(({ category, products: prods }) => (
                <div key={category?.id} className="p-4 sm:p-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl sm:text-3xl">{category?.iconEmoji}</span>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">
                      {category && t(category.translationKey)}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {prods.map((product) => {
                      const cheapestVariant = getCheapestVariant(product.id);
                      return (
                        <div
                          key={product.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl hover:from-blue-50 hover:to-white hover:shadow-md transition-all space-y-3 sm:space-y-0 border border-gray-100"
                        >
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900 text-sm sm:text-base">
                              {t(product.translationKey)}
                            </p>
                            {cheapestVariant && (
                              <div className="flex items-center space-x-2 mt-1">
                                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-green-100 text-green-800">
                                  {cheapestVariant.brandName}
                                </span>
                                <span className="text-sm font-bold text-green-600">
                                  €{cheapestVariant.price.toFixed(2)}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 sm:space-x-3 justify-end">
                            <input
                              type="number"
                              min="0.1"
                              step="0.1"
                              value={getQuantity(product.id)}
                              onChange={(e) =>
                                setQuantity(product.id, parseFloat(e.target.value) || 1)
                              }
                              className="w-16 sm:w-20 px-2 py-2 border-2 border-gray-300 rounded-lg text-center text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <span className="text-xs sm:text-sm text-gray-600 w-12 sm:w-14 font-medium">
                              {t(`home.unit.${product.defaultUnit}`)}
                            </span>
                            <button
                              onClick={() => handleAdd(product)}
                              className="px-4 sm:px-5 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:scale-95 transition-all font-semibold text-sm shadow-sm hover:shadow-md"
                            >
                              + {t('home.addToCart')}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

