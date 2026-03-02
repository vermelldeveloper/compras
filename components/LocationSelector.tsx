'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import type { UserLocation } from '@/lib/types';
import { getUserLocation, DEFAULT_LOCATION, formatDistance } from '@/lib/geolocation';

interface LocationSelectorProps {
  onLocationChange: (location: UserLocation) => void;
  currentLocation?: UserLocation;
}

export function LocationSelector({ onLocationChange, currentLocation }: LocationSelectorProps) {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoadingGeo, setIsLoadingGeo] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [location, setLocation] = useState<UserLocation>(currentLocation || DEFAULT_LOCATION);

  useEffect(() => {
    if (currentLocation) {
      setLocation(currentLocation);
    }
  }, [currentLocation]);

  const handleUseCurrentLocation = async () => {
    setIsLoadingGeo(true);
    const geoLocation = await getUserLocation();
    setIsLoadingGeo(false);

    if (geoLocation) {
      setLocation(geoLocation);
      onLocationChange(geoLocation);
      setIsOpen(false);
    } else {
      alert(t('location.geoError') || 'No se pudo obtener tu ubicación. Por favor, permite el acceso a tu ubicación o ingrésala manualmente.');
    }
  };

  const handleUseDefaultLocation = () => {
    setLocation(DEFAULT_LOCATION);
    onLocationChange(DEFAULT_LOCATION);
    setIsOpen(false);
  };

  const handleManualSearch = () => {
    // For MVP, we'll just use predefined locations
    // In production, this would call a geocoding API (Google Maps, Mapbox, etc.)
    const predefinedLocations: Record<string, UserLocation> = {
      'ourense': DEFAULT_LOCATION,
      'vigo': { lat: 42.2406, lng: -8.7207, city: 'Vigo', address: 'Vigo, España' },
      'santiago': { lat: 42.8782, lng: -8.5448, city: 'Santiago de Compostela', address: 'Santiago de Compostela, España' },
      'coruña': { lat: 43.3623, lng: -8.4115, city: 'A Coruña', address: 'A Coruña, España' },
      'pontevedra': { lat: 42.4333, lng: -8.6500, city: 'Pontevedra', address: 'Pontevedra, España' },
    };

    const searchLower = manualInput.toLowerCase().trim();
    const found = Object.entries(predefinedLocations).find(([key]) => 
      key.includes(searchLower) || searchLower.includes(key)
    );

    if (found) {
      const [, foundLocation] = found;
      setLocation(foundLocation);
      onLocationChange(foundLocation);
      setIsOpen(false);
      setManualInput('');
    } else {
      alert(t('location.notFound') || `No se encontró "${manualInput}". Prueba con: Ourense, Vigo, Santiago, A Coruña, Pontevedra.`);
    }
  };

  const displayLocation = location.city || location.address || 'Ourense';

  return (
    <div className="relative">
      {/* Location Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm sm:text-base shadow-sm"
      >
        <span className="text-lg">📍</span>
        <span className="font-medium text-gray-900 truncate max-w-[120px] sm:max-w-none">
          {displayLocation}
        </span>
        <span className="text-gray-400 text-xs sm:text-sm">▼</span>
      </button>

      {/* Dropdown Modal */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-25 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal - Fixed centered on mobile, dropdown on desktop */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100vw-2rem)] max-w-md sm:absolute sm:top-full sm:mt-2 sm:right-0 sm:left-auto sm:translate-x-0 sm:translate-y-0 sm:w-96 bg-white rounded-xl shadow-2xl z-50 border border-gray-200 max-h-[85vh] sm:max-h-[80vh] overflow-y-auto">
            <div className="p-5 sm:p-6 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  {t('location.selectLocation') || '📍 Selecciona tu ubicación'}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2"
                  aria-label="Cerrar"
                >
                  ×
                </button>
              </div>

              {/* Current Location Button */}
              <button
                onClick={handleUseCurrentLocation}
                disabled={isLoadingGeo}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 sm:py-3 min-h-[48px] bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed font-medium text-sm sm:text-base touch-manipulation"
              >
                {isLoadingGeo ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>{t('location.detecting') || 'Detectando...'}</span>
                  </>
                ) : (
                  <>
                    <span className="text-xl">🎯</span>
                    <span>{t('location.useCurrentLocation') || 'Usar mi ubicación actual'}</span>
                  </>
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center space-x-3">
                <div className="flex-1 border-t border-gray-300" />
                <span className="text-sm text-gray-500 font-medium">
                  {t('common.or') || 'o'}
                </span>
                <div className="flex-1 border-t border-gray-300" />
              </div>

              {/* Manual Search */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  {t('location.searchManually') || 'Buscar manualmente'}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={manualInput}
                    onChange={(e) => setManualInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleManualSearch()}
                    placeholder={t('location.placeholder') || 'Ej: Ourense, Vigo...'}
                    className="flex-1 px-3 sm:px-4 py-2.5 sm:py-2 min-h-[44px] text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleManualSearch}
                    disabled={!manualInput.trim()}
                    className="px-4 py-2.5 sm:py-2 min-h-[44px] min-w-[44px] bg-gray-600 text-white rounded-lg hover:bg-gray-700 active:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed touch-manipulation text-lg"
                  >
                    🔍
                  </button>
                </div>
                <p className="text-xs sm:text-xs text-gray-500">
                  {t('location.supportedCities') || 'Ciudades: Ourense, Vigo, Santiago, A Coruña, Pontevedra'}
                </p>
              </div>

              {/* Default Location */}
              <button
                onClick={handleUseDefaultLocation}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 min-h-[44px] bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors text-xs sm:text-sm touch-manipulation"
              >
                <span>🏠</span>
                <span>{t('location.useDefault') || 'Usar ubicación predeterminada (Ourense)'}</span>
              </button>

              {/* Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-3">
                <p className="text-xs sm:text-xs text-blue-800 leading-relaxed">
                  <strong>ℹ️ {t('location.why') || '¿Por qué?'}</strong><br />
                  {t('location.explanation') || 'Usamos tu ubicación para mostrarte los supermercados más cercanos y sus ofertas.'}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

