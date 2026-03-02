'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ItemsManager } from '@/components/admin/ItemsManager';
import { ProductsManager } from '@/components/admin/ProductsManager';

type Tab = 'items' | 'products' | 'export';

export default function AdminPage() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<Tab>('items');

  const tabs: { id: Tab; label: string; emoji: string }[] = [
    { id: 'items', label: t('admin.tabs.items') || 'Items & Precios', emoji: '💰' },
    { id: 'products', label: t('admin.tabs.products') || 'Productos', emoji: '📦' },
    { id: 'export', label: t('admin.tabs.export') || 'Export/Import', emoji: '💾' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                <span className="text-4xl">⚙️</span>
                {t('admin.title') || 'Panel Administrativo'}
              </h1>
              <p className="text-purple-100 mt-2 text-sm sm:text-base">
                {t('admin.subtitle') || 'Gestiona productos, precios y marcas'}
              </p>
            </div>
            
            {/* Back to App */}
            <a
              href="/"
              className="px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition-colors font-medium text-sm sm:text-base"
            >
              ← {t('admin.backToApp') || 'Volver a la App'}
            </a>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 sm:space-x-4 overflow-x-auto hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 sm:px-6 py-3 sm:py-4 font-medium text-sm sm:text-base whitespace-nowrap
                  border-b-2 transition-colors min-h-[44px] touch-manipulation
                  ${
                    activeTab === tab.id
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }
                `}
              >
                <span className="mr-2">{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'items' && <ItemsManager />}
        {activeTab === 'products' && <ProductsManager />}
        {activeTab === 'export' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold mb-4">
              {t('admin.export.title') || '💾 Export/Import'}
            </h2>
            <p className="text-gray-600">
              {t('admin.export.coming') || 'Funcionalidad de export/import próximamente...'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

