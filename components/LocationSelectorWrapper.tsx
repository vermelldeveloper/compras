'use client';

import { useState, useEffect } from 'react';
import { LocationSelector } from './LocationSelector';
import { DEFAULT_LOCATION } from '@/lib/geolocation';
import type { UserLocation } from '@/lib/types';

export function LocationSelectorWrapper() {
  const [mounted, setMounted] = useState(false);
  const [location, setLocation] = useState<UserLocation>(DEFAULT_LOCATION);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent hydration mismatch by not rendering until client
  if (!mounted) {
    return (
      <button className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm sm:text-base">
        <span className="text-lg">📍</span>
        <span className="font-medium text-gray-900 truncate max-w-[120px] sm:max-w-none">
          Ourense
        </span>
      </button>
    );
  }

  return (
    <LocationSelector
      currentLocation={location}
      onLocationChange={setLocation}
    />
  );
}

