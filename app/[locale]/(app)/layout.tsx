import { Navigation } from '@/components/Navigation';
import { LanguageSelector } from '@/components/LanguageSelector';
import { LocationSelectorWrapper } from '@/components/LocationSelectorWrapper';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-2 sm:space-x-4 md:space-x-8 flex-1">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600 truncate">
                🛒 <span className="hidden xs:inline">Arturito</span> Compras
              </h1>
              <Navigation />
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 ml-2 sm:ml-4">
              <LocationSelectorWrapper />
              <LanguageSelector />
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
          {children}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-4 sm:py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <p className="text-center text-gray-500 text-xs sm:text-sm">
            © 2024 Arturito Compras - MVP
          </p>
        </div>
      </footer>
    </div>
  );
}

