'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/cart-store';
import { CartPanel } from './CartPanel';
import type { Product, Price } from '@/lib/types';

interface FloatingCartProps {
  products: Product[];
  prices: Price[];
}

export function FloatingCart({ products, prices }: FloatingCartProps) {
  const t = useTranslations();
  const params = useParams();
  const locale = params.locale as string;
  const [isOpen, setIsOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Floating Cart Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110 active:scale-95 w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center"
        aria-label="Ver carrito"
      >
        {/* Cart Icon SVG */}
        <div className="relative w-7 h-7 sm:w-8 sm:h-8">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-full h-full"
          >
            {/* Cart body */}
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          
          {/* Badge Counter */}
          {totalItems > 0 && (
            <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold rounded-full min-w-[22px] h-[22px] flex items-center justify-center px-1.5 shadow-lg animate-bounce border-2 border-white">
              {totalItems > 99 ? '99+' : totalItems}
            </div>
          )}
        </div>
      </button>

      {/* Modal Backdrop & Cart Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
            onClick={() => setIsOpen(false)}
          />

          {/* Cart Panel - Slide in from right */}
          <div className="fixed inset-y-0 right-0 w-full sm:w-96 md:w-[28rem] bg-white shadow-2xl z-50 animate-slide-in-right overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 sm:p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0"
                  >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold">
                      {t('home.yourCart')}
                    </h2>
                    <p className="text-sm text-blue-100">
                      {t('home.itemsCount', { count: totalItems })}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                >
                  <span className="text-3xl leading-none">×</span>
                </button>
              </div>
            </div>

            {/* Cart Content - Scrollable */}
            <div className="flex-1 overflow-y-auto">
              <CartPanel products={products} prices={prices} compact />
            </div>

            {/* Footer with Compare Button */}
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              {items.length === 0 ? (
                <button
                  disabled
                  className="w-full py-4 bg-gradient-to-r from-gray-300 to-gray-400 text-white font-bold rounded-xl shadow-none cursor-not-allowed text-lg"
                >
                  <span>🛒 {t('home.emptyCart')}</span>
                </button>
              ) : (
                <Link
                  href={`/${locale}/compare`}
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg text-center"
                >
                  <span>✅ {t('home.compareButton')} ({totalItems})</span>
                </Link>
              )}
            </div>
          </div>
        </>
      )}

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </>
  );
}

