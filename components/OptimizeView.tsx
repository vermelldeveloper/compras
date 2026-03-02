'use client';

import { useState, useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';
import type { Store, Price, Product } from '@/lib/types';
import {
  computeSingleStoreTotals,
  computeBestSingleStore,
  computeOptimizedSplitWithReference,
} from '@/lib/pricing';

interface OptimizeViewProps {
  stores: Store[];
  prices: Price[];
  products: Product[];
}

export function OptimizeView({ stores, prices, products }: OptimizeViewProps) {
  const t = useTranslations();
  const locale = useLocale() as 'es' | 'pt';
  const router = useRouter();
  const params = useParams();
  const localeParam = params.locale as string;
  const items = useCartStore((state) => state.items);

  const [usePenalty, setUsePenalty] = useState(false);
  const [penaltyAmount] = useState(2);
  const [selectedSplit, setSelectedSplit] = useState<2 | 3>(2);

  const storeTotals = useMemo(() => {
    if (items.length === 0) return [];
    const storeIds = stores.map((s) => s.id);
    return computeSingleStoreTotals(items, prices, storeIds);
  }, [items, prices, stores]);

  const bestStore = useMemo(() => {
    return computeBestSingleStore(storeTotals);
  }, [storeTotals]);

  const optimizedSplit = useMemo(() => {
    if (!bestStore) return null;
    const storeIds = stores.map((s) => s.id);
    const penalty = usePenalty ? penaltyAmount : 0;
    return computeOptimizedSplitWithReference(
      items,
      prices,
      storeIds,
      selectedSplit,
      penalty,
      bestStore.total
    );
  }, [items, prices, stores, selectedSplit, usePenalty, penaltyAmount, bestStore]);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {t('home.emptyCart')}
        </h2>
        <p className="text-gray-600 mb-6">{t('home.emptyCartDesc')}</p>
        <button
          onClick={() => router.push(`/${localeParam}`)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
        >
          {t('compare.backToList')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t('optimize.title')}
          </h1>
          <p className="text-gray-600">{t('optimize.subtitle')}</p>
        </div>
        <button
          onClick={() => router.push(`/${localeParam}/compare`)}
          className="px-4 py-2 text-gray-600 hover:text-gray-900 font-medium"
        >
          ← {t('optimize.backToCompare')}
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Número de supermercados
          </label>
          <div className="flex space-x-3">
            <button
              onClick={() => setSelectedSplit(2)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                selectedSplit === 2
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t('optimize.split2Stores')}
            </button>
            <button
              onClick={() => setSelectedSplit(3)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                selectedSplit === 3
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t('optimize.split3Stores')}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={usePenalty}
                onChange={(e) => setUsePenalty(e.target.checked)}
                className="w-4 h-4 text-purple-600"
              />
              <span className="font-medium text-gray-900">
                {t('optimize.togglePenalty')}
              </span>
            </label>
            <p className="text-sm text-gray-500 ml-6">
              {t('optimize.penaltyDescription', { amount: penaltyAmount })}
            </p>
          </div>
        </div>
      </div>

      {/* Results */}
      {optimizedSplit && (
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border-2 border-purple-300 p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {t('optimize.optimizedIn', { count: optimizedSplit.stores.length })}
            </h2>
            <div className="flex items-baseline justify-center space-x-3">
              <span className="text-5xl font-bold text-purple-700">
                €{optimizedSplit.total.toFixed(2)}
              </span>
            </div>
            {optimizedSplit.savings > 0 && (
              <div className="mt-3">
                <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                  💰 {t('optimize.savingsVsBest')}: €{optimizedSplit.savings.toFixed(2)}
                </span>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-900">
              {t('optimize.shoppingPlan')}
            </h3>

            {optimizedSplit.plan.map((storePlan) => {
              const store = stores.find((s) => s.id === storePlan.storeId);

              return (
                <div
                  key={storePlan.storeId}
                  className="bg-white rounded-lg border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">
                        {t('optimize.buyAtStore', { store: store?.name })}
                      </h4>
                      <p className="text-sm text-gray-500">{store?.locationHint}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-purple-700">
                        €{storePlan.storeTotal.toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-500">
                        {storePlan.items.length} productos
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {storePlan.items.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      const cartItem = items.find((i) => i.productId === item.productId);

                      return (
                        <div
                          key={item.productId}
                          className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">
                              {product && t(product.translationKey)}
                            </p>
                            <p className="text-sm text-gray-500">
                              {item.quantity} {cartItem && t(`home.unit.${cartItem.unit}`)} × €
                              {item.price.toFixed(2)}
                            </p>
                          </div>
                          <p className="font-semibold text-gray-900">
                            €{(item.quantity * item.price).toFixed(2)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Comparison with best single store */}
      {bestStore && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Comparación con mejor opción de 1 solo supermercado
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">1 Supermercado</p>
              <p className="text-3xl font-bold text-gray-900">
                €{bestStore.total.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {stores.find((s) => s.id === bestStore.storeId)?.name}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">
                {selectedSplit} Supermercados {usePenalty && '(con penalización)'}
              </p>
              <p className="text-3xl font-bold text-purple-700">
                €{optimizedSplit?.total.toFixed(2)}
              </p>
              <p className="text-sm text-green-600 mt-1 font-semibold">
                {optimizedSplit && optimizedSplit.savings > 0
                  ? `Ahorras €${optimizedSplit.savings.toFixed(2)}`
                  : 'Sin ahorro adicional'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

