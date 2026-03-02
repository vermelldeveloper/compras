'use client';

import { useTranslations } from 'next-intl';
import type { Category } from '@/lib/types';

interface CategoryBarProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export function CategoryBar({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoryBarProps) {
  const t = useTranslations();

  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 py-4 sm:py-6">
      {/* Grid Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* Category Cards */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                selectedCategoryId === category.id
                  ? 'ring-4 ring-blue-500 shadow-xl scale-105'
                  : 'ring-1 ring-gray-200 hover:ring-2 hover:ring-blue-300 hover:shadow-lg hover:scale-105'
              }`}
            >
              <div className={`flex flex-col items-center justify-center p-3 sm:p-4 min-h-[90px] sm:min-h-[100px] ${
                selectedCategoryId === category.id
                  ? 'bg-gradient-to-br from-blue-500 to-blue-600'
                  : getCategoryGradient(category.id)
              }`}>
                {/* Icon/Emoji - Finger size, not toe size! 👆 */}
                <div className="mb-1.5">
                  <span className="text-3xl sm:text-4xl">
                    {category.iconEmoji}
                  </span>
                </div>
                
                {/* Label */}
                <div className={`text-center ${
                  selectedCategoryId === category.id ? 'text-white' : 'text-gray-900'
                }`}>
                  <p className="text-xs sm:text-sm font-bold leading-tight line-clamp-2">
                    {t(category.translationKey)}
                  </p>
                </div>
              </div>

              {/* Selected Indicator */}
              {selectedCategoryId === category.id && (
                <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md">
                  <span className="text-blue-600 text-lg">✓</span>
                </div>
              )}
              
              {/* Hover Overlay */}
              <div className={`absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 pointer-events-none ${
                selectedCategoryId === category.id ? 'hidden' : ''
              }`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Helper function to get category-specific gradients
function getCategoryGradient(categoryId: string): string {
  const gradients: Record<string, string> = {
    meat_dairy: 'bg-gradient-to-br from-red-50 to-red-100 group-hover:from-red-100 group-hover:to-red-200',
    bakery: 'bg-gradient-to-br from-amber-50 to-amber-100 group-hover:from-amber-100 group-hover:to-amber-200',
    grains: 'bg-gradient-to-br from-yellow-50 to-yellow-100 group-hover:from-yellow-100 group-hover:to-yellow-200',
    baby: 'bg-gradient-to-br from-pink-50 to-pink-100 group-hover:from-pink-100 group-hover:to-pink-200',
    beverages: 'bg-gradient-to-br from-cyan-50 to-cyan-100 group-hover:from-cyan-100 group-hover:to-cyan-200',
    snacks: 'bg-gradient-to-br from-orange-50 to-orange-100 group-hover:from-orange-100 group-hover:to-orange-200',
    fruits_vegetables: 'bg-gradient-to-br from-green-50 to-green-100 group-hover:from-green-100 group-hover:to-green-200',
    frozen: 'bg-gradient-to-br from-blue-50 to-blue-100 group-hover:from-blue-100 group-hover:to-blue-200',
    cleaning: 'bg-gradient-to-br from-purple-50 to-purple-100 group-hover:from-purple-100 group-hover:to-purple-200',
    personal_care: 'bg-gradient-to-br from-indigo-50 to-indigo-100 group-hover:from-indigo-100 group-hover:to-indigo-200',
    canned: 'bg-gradient-to-br from-emerald-50 to-emerald-100 group-hover:from-emerald-100 group-hover:to-emerald-200',
    condiments: 'bg-gradient-to-br from-rose-50 to-rose-100 group-hover:from-rose-100 group-hover:to-rose-200',
  };
  
  return gradients[categoryId] || 'bg-gradient-to-br from-gray-50 to-gray-100 group-hover:from-gray-100 group-hover:to-gray-200';
}

