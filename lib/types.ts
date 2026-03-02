export type Unit = 'kg' | 'unit' | 'pack' | 'g' | 'l';

// Ubicación del usuario
export interface UserLocation {
  lat: number;
  lng: number;
  city?: string;
  address?: string;
}

// Cadena de supermercado (ej: LIDL, Mercadona)
export interface StoreChain {
  id: string; // ej: "lidl"
  name: string; // ej: "Lidl"
  logoUrl: string;
  color?: string; // Color de marca para UI
}

// Ubicación/Sucursal específica de una cadena
export interface StoreLocation {
  id: string; // ej: "lidl_ponxos"
  chainId: string; // ej: "lidl"
  name: string; // ej: "Lidl Rúa dos Ponxos"
  address: string;
  city: string;
  postalCode?: string;
  lat: number;
  lng: number;
  phone?: string;
  schedule?: string;
  score?: number; // Rating específico de la sucursal
}

// Backward compatibility - Store ahora puede ser cadena o ubicación
export interface Store {
  id: string;
  name: string;
  logoUrl: string;
  locationHint?: string; // Deprecated
  score: number;
  // Nuevos campos opcionales para transición
  lat?: number;
  lng?: number;
  address?: string;
  chainId?: string;
}

export interface Category {
  id: string;
  translationKey: string;
  iconEmoji: string;
  imageUrl?: string; // Nueva: imagen para la categoría
}

// Producto base (genérico, ej: "Jamón York")
export interface Product {
  id: string;
  translationKey: string;
  categoryId: string;
  defaultUnit: Unit;
  synonyms: {
    es: string[];
    pt: string[];
  };
  variants: ProductVariant[]; // Nueva: lista de variantes del producto
}

// Variante específica de producto (ej: "Jamón York Campofrío")
export interface ProductVariant {
  id: string; // Formato: productId_brand_store (ej: "ham_campofrío_mercadona")
  productId: string; // Referencia al producto base
  brandName: string; // Nombre de la marca (ej: "Campofrío", "Marca Blanca")
  storeId: string; // Tienda donde está disponible
  translationKey?: string; // Opcional: para nombre específico traducido
  unit: Unit;
  unitSize: string; // ej: "200g", "1kg"
  price: number;
  isStoreBrand: boolean; // true si es marca blanca de la tienda
}

// Item: Reemplazo de Price con más información
// Representa un producto específico disponible en una sucursal
export interface Item {
  id: string; // ej: "lidl_ponxos_ham_campofrío_200g"
  variantId: string; // Referencia a la variante del producto
  productId: string; // Referencia al producto base
  storeLocationId: string; // Sucursal específica donde está disponible
  chainId: string; // Cadena del supermercado
  brandName: string;
  displayName: {
    es: string;
    pt: string;
  };
  unit: Unit;
  unitSize: string;
  price: number;
  pricePerUnit?: number; // Precio por kg/l/unidad para comparar
  pricePerUnitLabel?: string; // ej: "€/kg"
  lastUpdated: string;
  isStoreBrand: boolean;
  inStock: boolean; // Disponibilidad
  isPromo?: boolean; // Si está en oferta
  promoPrice?: number; // Precio de oferta
  promoEndDate?: string; // Fin de la oferta
  imageUrl?: string; // Imagen del producto
  barcode?: string; // Código de barras
}

// Backward compatibility - Price
export interface Price {
  variantId: string;
  productId: string;
  storeId: string;
  brandName: string;
  displayName: {
    es: string;
    pt: string;
  };
  unit: Unit;
  unitSize: string;
  price: number;
  lastUpdated: string;
  isStoreBrand: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string; // Nueva: variante específica seleccionada
  quantity: number;
  unit: Unit;
}

export interface StoreTotals {
  storeId: string;
  total: number;
  coverage: {
    found: number;
    total: number;
  };
  missingProducts: string[];
  items: {
    productId: string;
    variantId: string; // Nueva: incluye variante
    price: number;
    quantity: number;
  }[];
}

export interface OptimizedSplit {
  stores: string[];
  total: number;
  savings: number;
  plan: {
    storeId: string;
    items: {
      productId: string;
      variantId: string; // Nueva: incluye variante
      quantity: number;
      price: number;
    }[];
    storeTotal: number;
  }[];
}

