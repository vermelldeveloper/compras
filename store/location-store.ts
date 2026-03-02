import { create } from 'zustand';
import type { UserLocation } from '@/lib/types';
import { DEFAULT_LOCATION } from '@/lib/geolocation';

interface LocationStore {
  userLocation: UserLocation;
  setUserLocation: (location: UserLocation) => void;
  radiusKm: number;
  setRadiusKm: (radius: number) => void;
}

export const useLocationStore = create<LocationStore>((set) => ({
  userLocation: DEFAULT_LOCATION,
  setUserLocation: (location) => set({ userLocation: location }),
  radiusKm: 15,
  setRadiusKm: (radius) => set({ radiusKm: radius }),
}));

