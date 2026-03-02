import storesData from '@/public/mocks/stores.json';
import catalogData from '@/public/mocks/catalog.json';
import pricesData from '@/public/mocks/prices.json';
import chainsData from '@/public/mocks/chains.json';
import locationsData from '@/public/mocks/locations.json';
import itemsData from '@/public/mocks/items.json';
import type { 
  Store, 
  Category, 
  Product, 
  Price, 
  StoreChain, 
  StoreLocation, 
  Item,
  UserLocation 
} from './types';
import { filterStoresByRadius, sortStoresByDistance } from './geolocation';

// New API functions for chains and locations
export async function getStoreChains(): Promise<StoreChain[]> {
  await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 200));
  return chainsData as StoreChain[];
}

export async function getStoreLocations(): Promise<StoreLocation[]> {
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 300));
  return locationsData as StoreLocation[];
}

export async function getStoreLocationsByChain(chainId: string): Promise<StoreLocation[]> {
  const locations = await getStoreLocations();
  return locations.filter(loc => loc.chainId === chainId);
}

export async function getNearbyStores(
  userLocation: UserLocation,
  radiusKm: number = 15
): Promise<Array<StoreLocation & { distance: number }>> {
  const locations = await getStoreLocations();
  return filterStoresByRadius(locations, userLocation, radiusKm);
}

export async function getAllStoresSorted(
  userLocation: UserLocation
): Promise<Array<StoreLocation & { distance: number }>> {
  const locations = await getStoreLocations();
  return sortStoresByDistance(locations, userLocation);
}

// Backward compatibility
export async function getStores(): Promise<Store[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 300));
  return storesData as Store[];
}

export async function getCategories(): Promise<Category[]> {
  await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 200));
  return catalogData.categories as Category[];
}

export async function getProducts(): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 200));
  return catalogData.products as Product[];
}

// New Items API
export async function getItems(): Promise<Item[]> {
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 300));
  return (itemsData as any).items as Item[];
}

export async function getItemsByStoreLocation(storeLocationId: string): Promise<Item[]> {
  const items = await getItems();
  return items.filter(item => item.storeLocationId === storeLocationId);
}

export async function getItemsByChain(chainId: string): Promise<Item[]> {
  const items = await getItems();
  return items.filter(item => item.chainId === chainId);
}

export async function getItemsByProduct(productId: string): Promise<Item[]> {
  const items = await getItems();
  return items.filter(item => item.productId === productId);
}

export async function getCheapestItemForProduct(
  productId: string,
  nearbyStoreIds?: string[]
): Promise<Item | null> {
  let items = await getItemsByProduct(productId);
  
  // Filter by nearby stores if provided
  if (nearbyStoreIds && nearbyStoreIds.length > 0) {
    items = items.filter(item => nearbyStoreIds.includes(item.storeLocationId));
  }
  
  // Filter only in stock items
  items = items.filter(item => item.inStock);
  
  if (items.length === 0) return null;
  
  // Sort by price (considering promo price if available)
  return items.sort((a, b) => {
    const priceA = a.isPromo && a.promoPrice ? a.promoPrice : a.price;
    const priceB = b.isPromo && b.promoPrice ? b.promoPrice : b.price;
    
    if (priceA === priceB) {
      return a.isStoreBrand ? -1 : 1;
    }
    return priceA - priceB;
  })[0];
}

// Backward compatibility - Prices API (maps Items to Prices)
export async function getPrices(): Promise<Price[]> {
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 300));
  return (pricesData as any).prices as Price[];
}

export async function getPricesByStore(storeId: string): Promise<Price[]> {
  const prices = await getPrices();
  return prices.filter(p => p.storeId === storeId);
}

export async function getPricesByProduct(productId: string): Promise<Price[]> {
  const prices = await getPrices();
  return prices.filter(p => p.productId === productId);
}

export async function getVariantPrice(variantId: string): Promise<Price | null> {
  const prices = await getPrices();
  return prices.find(p => p.variantId === variantId) || null;
}

/**
 * Get the cheapest variant for a product across all stores
 */
export async function getCheapestVariant(productId: string): Promise<Price | null> {
  const variants = await getPricesByProduct(productId);
  if (variants.length === 0) return null;
  
  // Sort by price and prefer store brands when prices are equal
  return variants.sort((a, b) => {
    if (a.price === b.price) {
      return a.isStoreBrand ? -1 : 1;
    }
    return a.price - b.price;
  })[0];
}

/**
 * Get cheapest variant per store for a product
 */
export async function getCheapestVariantPerStore(
  productId: string
): Promise<Map<string, Price>> {
  const variants = await getPricesByProduct(productId);
  const byStore = new Map<string, Price>();
  
  variants.forEach(variant => {
    const existing = byStore.get(variant.storeId);
    if (!existing || variant.price < existing.price) {
      byStore.set(variant.storeId, variant);
    }
  });
  
  return byStore;
}

/**
 * Get all variants for a product in a specific store
 */
export async function getVariantsByProductAndStore(
  productId: string,
  storeId: string
): Promise<Price[]> {
  const prices = await getPrices();
  return prices.filter(p => p.productId === productId && p.storeId === storeId);
}

export async function searchProducts(
  query: string,
  products: Product[],
  locale: 'es' | 'pt'
): Promise<Product[]> {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase().trim();
  
  return products.filter(product => {
    // Search in synonyms for the current locale
    const synonyms = product.synonyms[locale] || [];
    return synonyms.some(synonym => 
      synonym.toLowerCase().includes(lowerQuery)
    );
  });
}

/**
 * Filter products by category
 */
export function filterProductsByCategory(
  products: Product[],
  categoryId: string | null
): Product[] {
  if (!categoryId) return products;
  return products.filter(p => p.categoryId === categoryId);
}

