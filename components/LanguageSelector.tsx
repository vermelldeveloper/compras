'use client';

import { useParams, usePathname, useRouter } from 'next/navigation';

export function LanguageSelector() {
  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();
  const locale = params.locale as string;

  const handleChange = (newLocale: string) => {
    // Replace the locale in the pathname
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleChange('es')}
        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
          locale === 'es'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => handleChange('pt')}
        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
          locale === 'pt'
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        }`}
      >
        PT
      </button>
    </div>
  );
}

