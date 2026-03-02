'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useCartStore } from '@/store/cart-store';
import type { Product, Price } from '@/lib/types';

interface CartPanelProps {
  products: Product[];
  prices: Price[];
  compact?: boolean; // For floating cart modal
}

export function CartPanel({ products, prices, compact = false }: CartPanelProps) {
  const t = useTranslations();
  const locale = useLocale() as 'es' | 'pt';
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const updateVariant = useCartStore((state) => state.updateVariant);
  const removeItem = useCartStore((state) => state.removeItem);

  // Get all variants for a product
  const getProductVariants = (productId: string): Price[] => {
    return prices.filter((p) => p.productId === productId);
  };

  // Get selected variant details
  const getVariantDetails = (variantId: string): Price | null => {
    return prices.find((p) => p.variantId === variantId) || null;
  };

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8 text-center">
        <div className="flex justify-center mb-3 sm:mb-4">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-16 h-16 sm:w-20 sm:h-20 text-gray-300"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
          {t('home.emptyCart')}
        </h3>
        <p className="text-sm sm:text-base text-gray-500">{t('home.emptyCartDesc')}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-3 sm:p-4 border-b border-gray-200">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">
          {t('home.yourCart')}
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">
          {t('home.itemsCount', { count: items.length })}
        </p>
      </div>

      <div className="divide-y divide-gray-200 max-h-[50vh] sm:max-h-96 overflow-y-auto">
        {items.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          const variants = getProductVariants(item.productId);
          const currentVariant = getVariantDetails(item.variantId);
          
          if (!product) return null;

          return (
            <div key={item.productId} className="p-3 sm:p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 text-sm sm:text-base truncate">
                    {t(product.translationKey)}
                  </h4>
                  {currentVariant && (
                    <p className="text-xs sm:text-sm text-green-600 font-medium">
                      {currentVariant.brandName} - €{currentVariant.price.toFixed(2)}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => removeItem(item.productId)}
                  className="text-red-500 hover:text-red-700 ml-2 text-lg sm:text-xl"
                  aria-label="Eliminar"
                >
                  ✕
                </button>
              </div>

              {/* Variant Selector */}
              {variants.length > 1 && (
                <div className="mb-3">
                  <label className="block text-xs text-gray-600 mb-1">
                    {t('common.brand')}:
                  </label>
                  <select
                    value={item.variantId}
                    onChange={(e) => updateVariant(item.productId, e.target.value)}
                    className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  >
                    {variants.map((variant) => (
                      <option key={variant.variantId} value={variant.variantId}>
                        {variant.brandName} - €{variant.price.toFixed(2)} ({variant.unitSize})
                        {variant.isStoreBrand && ' ⭐'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Quantity Controls */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() =>
                    updateQuantity(item.productId, Math.max(0.1, item.quantity - 0.5))
                  }
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-sm"
                >
                  −
                </button>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.productId, parseFloat(e.target.value) || 0.1)
                  }
                  className="w-16 sm:w-20 px-2 py-1 border border-gray-300 rounded text-center text-sm"
                />
                <span className="text-xs sm:text-sm text-gray-600 min-w-[40px]">
                  {t(`home.unit.${item.unit}`)}
                </span>
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity + 0.5)}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center font-bold text-sm"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

