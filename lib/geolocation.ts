import type { UserLocation, StoreLocation } from './types';

/**
 * Calculate distance between two points using Haversine formula
 * @returns distance in kilometers
 */
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 100) / 100; // Round to 2 decimals
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Get distance between user and store location
 */
export function getDistanceToStore(
  userLocation: UserLocation,
  storeLocation: StoreLocation
): number {
  return calculateDistance(
    userLocation.lat,
    userLocation.lng,
    storeLocation.lat,
    storeLocation.lng
  );
}

/**
 * Filter stores within radius
 * @param stores - Array of store locations
 * @param userLocation - User's location
 * @param radiusKm - Maximum radius in kilometers
 * @returns Filtered stores with distance
 */
export function filterStoresByRadius(
  stores: StoreLocation[],
  userLocation: UserLocation,
  radiusKm: number = 15
): Array<StoreLocation & { distance: number }> {
  return stores
    .map((store) => ({
      ...store,
      distance: getDistanceToStore(userLocation, store),
    }))
    .filter((store) => store.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance);
}

/**
 * Sort stores by distance
 */
export function sortStoresByDistance(
  stores: StoreLocation[],
  userLocation: UserLocation
): Array<StoreLocation & { distance: number }> {
  return stores
    .map((store) => ({
      ...store,
      distance: getDistanceToStore(userLocation, store),
    }))
    .sort((a, b) => a.distance - b.distance);
}

/**
 * Format distance for display
 */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  }
  return `${distanceKm.toFixed(1)}km`;
}

/**
 * Get user's current location using browser API
 */
export async function getUserLocation(): Promise<UserLocation | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error('Error getting location:', error);
        resolve(null);
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  });
}

/**
 * Default location: Ourense, Spain
 */
export const DEFAULT_LOCATION: UserLocation = {
  lat: 42.33766907233468,
  lng: -7.874499539611384,
  city: 'Ourense',
  address: 'Ourense, España',
};

