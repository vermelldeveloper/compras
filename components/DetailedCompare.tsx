'use client';

import { useTranslations } from 'next-intl';
import type { Store, Price, Product, CartItem } from '@/lib/types';

interface DetailedCompareProps {
  store1: Store;
  store2: Store;
  cartItems: CartItem[];
  products: Product[];
  prices: Price[];
  onClose: () => void;
}

export function DetailedCompare({
  store1,
  store2,
  cartItems,
  products,
  prices,
  onClose,
}: DetailedCompareProps) {
  const t = useTranslations();

  // Get price for a specific variant
  const getVariantPrice = (variantId: string): Price | null => {
    return prices.find((p) => p.variantId === variantId) || null;
  };

  // Get cheapest variant for a product in a specific store
  const getCheapestInStore = (productId: string, storeId: string): Price | null => {
    const storeVariants = prices.filter(
      (p) => p.productId === productId && p.storeId === storeId
    );
    if (storeVariants.length === 0) return null;
    return storeVariants.sort((a, b) => a.price - b.price)[0];
  };

  let total1 = 0;
  let total2 = 0;

  const comparisons = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    const selectedVariant = getVariantPrice(item.variantId);
    
    const price1 = getCheapestInStore(item.productId, store1.id);
    const price2 = getCheapestInStore(item.productId, store2.id);

    const subtotal1 = price1 ? price1.price * item.quantity : 0;
    const subtotal2 = price2 ? price2.price * item.quantity : 0;

    if (price1) total1 += subtotal1;
    if (price2) total2 += subtotal2;

    const difference = subtotal1 - subtotal2;

    return {
      product,
      quantity: item.quantity,
      unit: item.unit,
      price1,
      price2,
      subtotal1,
      subtotal2,
      difference,
    };
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {t('compare.productByProduct')}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <h3 className="font-bold text-blue-900 text-sm sm:text-base">{store1.name}</h3>
              <p className="text-xs sm:text-sm text-blue-700 mt-1">
                {t('common.total')}: €{total1.toFixed(2)}
              </p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <h3 className="font-bold text-purple-900 text-sm sm:text-base">{store2.name}</h3>
              <p className="text-xs sm:text-sm text-purple-700 mt-1">
                {t('common.total')}: €{total2.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Product Comparison List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
          <div className="space-y-3">
            {comparisons.map((comp, idx) => {
              if (!comp.product) return null;

              const isCheaper1 = comp.price1 && comp.price2 && comp.difference < 0;
              const isCheaper2 = comp.price1 && comp.price2 && comp.difference > 0;
              const isSamePrice = comp.price1 && comp.price2 && comp.difference === 0;

              return (
                <div
                  key={idx}
                  className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200"
                >
                  {/* Product Name */}
                  <div className="mb-3">
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                      {t(comp.product.translationKey)}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {comp.quantity} {t(`home.unit.${comp.unit}`)}
                    </p>
                  </div>

                  {/* Price Comparison */}
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {/* Store 1 */}
                    <div
                      className={`p-2 sm:p-3 rounded-lg ${
                        isCheaper1
                          ? 'bg-green-100 border-2 border-green-500'
                          : 'bg-white border border-gray-300'
                      }`}
                    >
                      {comp.price1 ? (
                        <>
                          <p className="text-xs text-gray-600 mb-1">{comp.price1.brandName}</p>
                          <p className="text-sm sm:text-base font-bold text-gray-900">
                            €{comp.subtotal1.toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">
                            €{comp.price1.price.toFixed(2)} × {comp.quantity}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs sm:text-sm text-red-600 font-medium">
                          {t('common.notAvailable')}
                        </p>
                      )}
                    </div>

                    {/* Store 2 */}
                    <div
                      className={`p-2 sm:p-3 rounded-lg ${
                        isCheaper2
                          ? 'bg-green-100 border-2 border-green-500'
                          : 'bg-white border border-gray-300'
                      }`}
                    >
                      {comp.price2 ? (
                        <>
                          <p className="text-xs text-gray-600 mb-1">{comp.price2.brandName}</p>
                          <p className="text-sm sm:text-base font-bold text-gray-900">
                            €{comp.subtotal2.toFixed(2)}
                          </p>
                          <p className="text-xs text-gray-500">
                            €{comp.price2.price.toFixed(2)} × {comp.quantity}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs sm:text-sm text-red-600 font-medium">
                          {t('common.notAvailable')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Difference */}
                  {comp.price1 && comp.price2 && (
                    <div className="mt-2 text-center">
                      <span
                        className={`text-xs sm:text-sm font-semibold ${
                          isCheaper1
                            ? 'text-blue-600'
                            : isCheaper2
                            ? 'text-purple-600'
                            : 'text-gray-600'
                        }`}
                      >
                        {isSamePrice
                          ? `✓ ${t('compare.samePrice')}`
                          : isCheaper1
                          ? `${store1.name} €${Math.abs(comp.difference).toFixed(2)} ${t('compare.cheaper')}`
                          : `${store2.name} €${Math.abs(comp.difference).toFixed(2)} ${t('compare.cheaper')}`}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer with total difference */}
        <div className="p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <span className="text-sm sm:text-base font-medium text-gray-700">
              {t('compare.difference')}:
            </span>
            <div className="text-right">
              <p
                className={`text-xl sm:text-2xl font-bold ${
                  total1 < total2
                    ? 'text-blue-600'
                    : total1 > total2
                    ? 'text-purple-600'
                    : 'text-gray-900'
                }`}
              >
                €{Math.abs(total1 - total2).toFixed(2)}
              </p>
              <p className="text-xs sm:text-sm text-gray-600">
                {total1 < total2
                  ? `${store1.name} ${t('compare.cheaper')}`
                  : total1 > total2
                  ? `${store2.name} ${t('compare.cheaper')}`
                  : t('compare.samePrice')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

