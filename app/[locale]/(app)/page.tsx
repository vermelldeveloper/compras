import { useTranslations } from 'next-intl';
import { getProducts, getCategories, getPrices } from '@/lib/data';
import { ProductSearch } from '@/components/ProductSearch';
import { FloatingCart } from '@/components/FloatingCart';

export default async function HomePage() {
  const [products, categories, prices] = await Promise.all([
    getProducts(),
    getCategories(),
    getPrices(),
  ]);

  return (
    <div className="space-y-0">
      {/* Full-width Product Search */}
      <ProductSearch products={products} categories={categories} prices={prices} />

      {/* Floating Cart Icon */}
      <FloatingCart products={products} prices={prices} />
    </div>
  );
}

function HomeHeader() {
  const t = useTranslations('home');

  return (
    <div className="text-center sm:text-left mb-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{t('title')}</h1>
      <p className="text-sm sm:text-base text-gray-600">
        {t('selectCategory')}
      </p>
    </div>
  );
}

