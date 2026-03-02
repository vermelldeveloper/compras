'use client';

import { useMemo, useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import type { Store, Price, Product } from '@/lib/types';
import { computeSingleStoreTotals, computeBestSingleStore } from '@/lib/pricing';
import { DetailedCompare } from './DetailedCompare';

interface CompareViewProps {
  stores: Store[];
  prices: Price[];
  products: Product[];
}

export function CompareView({ stores, prices, products }: CompareViewProps) {
  const t = useTranslations();
  const locale = useLocale() as 'es' | 'pt';
  const router = useRouter();
  const params = useParams();
  const localeParam = params.locale as string;
  const items = useCartStore((state) => state.items);
  const updateVariant = useCartStore((state) => state.updateVariant);
  const [expandedStore, setExpandedStore] = useState<string | null>(null);
  const [showDetailedCompare, setShowDetailedCompare] = useState(false);
  const [selectedStores, setSelectedStores] = useState<[string?, string?]>([undefined, undefined]);

  const storeTotals = useMemo(() => {
    if (items.length === 0) return [];
    const storeIds = stores.map((s) => s.id);
    return computeSingleStoreTotals(items, prices, storeIds);
  }, [items, prices, stores]);

  const bestStore = useMemo(() => {
    return computeBestSingleStore(storeTotals);
  }, [storeTotals]);

  // Get all variants for a product
  const getProductVariants = (productId: string): Price[] => {
    return prices.filter((p) => p.productId === productId);
  };

  // Get variant details
  const getVariantDetails = (variantId: string): Price | null => {
    return prices.find((p) => p.variantId === variantId) || null;
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-12 sm:py-16">
        <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🛒</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          {t('home.emptyCart')}
        </h2>
        <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{t('home.emptyCartDesc')}</p>
        <button
          onClick={() => router.push(`/${localeParam}`)}
          className="px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm sm:text-base"
        >
          {t('compare.backToList')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
            {t('compare.title')}
          </h1>
          <p className="text-sm sm:text-base text-gray-600">{t('compare.subtitle')}</p>
        </div>
        <button
          onClick={() => router.push(`/${localeParam}`)}
          className="px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-600 hover:text-gray-900 font-medium"
        >
          ← {t('compare.backToList')}
        </button>
      </div>

      {/* Stores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
        {storeTotals.map((storeTotal) => {
          const store = stores.find((s) => s.id === storeTotal.storeId);
          const isBest = bestStore?.storeId === storeTotal.storeId;
          const isExpanded = expandedStore === storeTotal.storeId;

          return (
            <div
              key={storeTotal.storeId}
              className={`bg-white rounded-lg border-2 p-4 sm:p-6 transition-all ${
                isBest ? 'border-green-500 shadow-lg' : 'border-gray-200 shadow-sm'
              }`}
            >
              {isBest && (
                <div className="mb-3 sm:mb-4">
                  <span className="inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs sm:text-sm font-semibold">
                    ✓ {t('compare.bestSingleStore')}
                  </span>
                </div>
              )}

              <div className="mb-3 sm:mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">{store?.name}</h3>
                <p className="text-xs sm:text-sm text-gray-500">{store?.locationHint}</p>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm sm:text-base text-gray-600">{t('common.total')}</span>
                  <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                    €{storeTotal.total.toFixed(2)}
                  </span>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-600">
                      {t('compare.coverage', {
                        found: storeTotal.coverage.found,
                        total: storeTotal.coverage.total,
                      })}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {Math.round(
                        (storeTotal.coverage.found / storeTotal.coverage.total) * 100
                      )}
                      %
                    </span>
                  </div>
                </div>

                {/* Products List */}
                <button
                  onClick={() => setExpandedStore(isExpanded ? null : storeTotal.storeId)}
                  className="w-full pt-2 sm:pt-3 border-t border-gray-200 text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium text-left"
                >
                  {isExpanded ? '▼' : '▶'} Ver productos ({storeTotal.items.length})
                </button>

                {isExpanded && (
                  <div className="space-y-2 pt-2 max-h-60 overflow-y-auto">
                    {storeTotal.items.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      const cartItem = items.find((i) => i.productId === item.productId);
                      const variants = getProductVariants(item.productId);
                      const currentVariant = getVariantDetails(item.variantId);

                      if (!product || !cartItem) return null;

                      return (
                        <div key={item.productId} className="bg-gray-50 p-2 rounded text-xs">
                          <div className="font-medium text-gray-900">
                            {t(product.translationKey)}
                          </div>
                          {currentVariant && (
                            <div className="text-green-600 mt-1">
                              {currentVariant.brandName} - €{currentVariant.price.toFixed(2)}
                            </div>
                          )}
                          {variants.length > 1 && (
                            <select
                              value={cartItem.variantId}
                              onChange={(e) => updateVariant(item.productId, e.target.value)}
                              className="w-full mt-2 px-2 py-1 text-xs border border-gray-300 rounded"
                            >
                              {variants.map((v) => (
                                <option key={v.variantId} value={v.variantId}>
                                  {v.brandName} - €{v.price.toFixed(2)}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {storeTotal.missingProducts.length > 0 && (
                  <div className="pt-2 sm:pt-3 border-t border-gray-200">
                    <p className="text-xs sm:text-sm text-red-600 font-medium mb-2">
                      {t('compare.missingProducts')}:
                    </p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {storeTotal.missingProducts.map((productId) => {
                        const product = products.find((p) => p.id === productId);
                        return (
                          <li key={productId}>
                            • {product && t(product.translationKey)}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Comparison Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
          {t('compare.compareDetailed')}
        </h3>
        <p className="text-sm text-gray-600 mb-4">{t('compare.selectTwoStores')}</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Tienda 1:
            </label>
            <select
              value={selectedStores[0] || ''}
              onChange={(e) => setSelectedStores([e.target.value, selectedStores[1]])}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">Seleccionar...</option>
              {stores.map((store) => (
                <option key={store.id} value={store.id}>
                  {store.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Tienda 2:
            </label>
            <select
              value={selectedStores[1] || ''}
              onChange={(e) => setSelectedStores([selectedStores[0], e.target.value])}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">Seleccionar...</option>
              {stores.map((store) => (
                <option 
                  key={store.id} 
                  value={store.id}
                  disabled={store.id === selectedStores[0]}
                >
                  {store.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => setShowDetailedCompare(true)}
          disabled={!selectedStores[0] || !selectedStores[1]}
          className="w-full mt-4 px-4 py-2 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-sm sm:text-base disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Comparar en detalle
        </button>
      </div>

      {/* Action Button */}
      <div className="flex justify-center pt-4 sm:pt-6">
        <button
          onClick={() => router.push(`/${localeParam}/optimize`)}
          className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-semibold text-base sm:text-lg shadow-lg"
        >
          {t('compare.goToOptimize')} →
        </button>
      </div>

      {/* Detailed Compare Modal */}
      {showDetailedCompare && selectedStores[0] && selectedStores[1] && (
        <DetailedCompare
          store1={stores.find((s) => s.id === selectedStores[0])!}
          store2={stores.find((s) => s.id === selectedStores[1])!}
          cartItems={items}
          products={products}
          prices={prices}
          onClose={() => setShowDetailedCompare(false)}
        />
      )}
    </div>
  );
}

