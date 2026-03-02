'use client';

import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart-store';

export function CompareButton() {
  const t = useTranslations('home');
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;
  const items = useCartStore((state) => state.items);

  const handleCompare = () => {
    if (items.length > 0) {
      router.push(`/${locale}/compare`);
    }
  };

  return (
    <button
      onClick={handleCompare}
      disabled={items.length === 0}
      className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${
        items.length === 0
          ? 'bg-gray-300 cursor-not-allowed'
          : 'bg-green-600 hover:bg-green-700'
      }`}
    >
      {t('compareButton')} {items.length > 0 && `(${items.length})`}
    </button>
  );
}

