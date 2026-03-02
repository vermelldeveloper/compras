/**
 * Validation utilities for admin panel
 */

interface Item {
  id: string;
  variantId: string;
  productId: string;
  storeLocationId: string;
  chainId: string;
  brandName: string;
  price: number;
  unitSize: string;
  inStock: boolean;
  isPromo?: boolean;
  promoPrice?: number;
}

interface Product {
  id: string;
  translationKey: string;
  categoryId: string;
  defaultUnit: string;
  synonyms: {
    es: string[];
    pt: string[];
  };
}

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

/**
 * Validate item data
 */
export function validateItem(item: Item): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required fields
  if (!item.id || item.id.trim() === '') {
    errors.push({ field: 'id', message: 'ID es requerido', severity: 'error' });
  }

  if (!item.productId || item.productId.trim() === '') {
    errors.push({ field: 'productId', message: 'Product ID es requerido', severity: 'error' });
  }

  if (!item.brandName || item.brandName.trim() === '') {
    errors.push({ field: 'brandName', message: 'Nombre de marca es requerido', severity: 'error' });
  }

  // Price validation
  if (item.price === undefined || item.price === null) {
    errors.push({ field: 'price', message: 'Precio es requerido', severity: 'error' });
  } else if (item.price < 0) {
    errors.push({ field: 'price', message: 'Precio no puede ser negativo', severity: 'error' });
  } else if (item.price === 0) {
    errors.push({ field: 'price', message: 'Precio es 0, ¿es correcto?', severity: 'warning' });
  } else if (item.price > 1000) {
    errors.push({ field: 'price', message: 'Precio muy alto, verifica', severity: 'warning' });
  }

  // Promo validation
  if (item.isPromo) {
    if (!item.promoPrice) {
      errors.push({
        field: 'promoPrice',
        message: 'Precio promocional requerido si isPromo es true',
        severity: 'error',
      });
    } else if (item.promoPrice >= item.price) {
      errors.push({
        field: 'promoPrice',
        message: 'Precio promocional debe ser menor al precio normal',
        severity: 'error',
      });
    }
  }

  return errors;
}

/**
 * Validate product data
 */
export function validateProduct(product: Product): ValidationError[] {
  const errors: ValidationError[] = [];

  // Required fields
  if (!product.id || product.id.trim() === '') {
    errors.push({ field: 'id', message: 'ID es requerido', severity: 'error' });
  }

  if (!product.categoryId || product.categoryId.trim() === '') {
    errors.push({ field: 'categoryId', message: 'Categoría es requerida', severity: 'error' });
  }

  if (!product.defaultUnit || product.defaultUnit.trim() === '') {
    errors.push({ field: 'defaultUnit', message: 'Unidad por defecto es requerida', severity: 'error' });
  }

  // Synonyms validation
  if (!product.synonyms || !product.synonyms.es || product.synonyms.es.length === 0) {
    errors.push({
      field: 'synonyms.es',
      message: 'Debe tener al menos 1 sinónimo en español',
      severity: 'error',
    });
  }

  if (!product.synonyms || !product.synonyms.pt || product.synonyms.pt.length === 0) {
    errors.push({
      field: 'synonyms.pt',
      message: 'Debe tener al menos 1 sinónimo en portugués',
      severity: 'error',
    });
  }

  return errors;
}

/**
 * Validate entire items array
 */
export function validateItems(items: Item[]): { valid: boolean; errors: Map<string, ValidationError[]> } {
  const errorMap = new Map<string, ValidationError[]>();
  let hasErrors = false;

  items.forEach((item) => {
    const itemErrors = validateItem(item);
    if (itemErrors.some((e) => e.severity === 'error')) {
      hasErrors = true;
    }
    if (itemErrors.length > 0) {
      errorMap.set(item.id, itemErrors);
    }
  });

  return { valid: !hasErrors, errors: errorMap };
}

/**
 * Validate entire products array
 */
export function validateProducts(products: Product[]): {
  valid: boolean;
  errors: Map<string, ValidationError[]>;
} {
  const errorMap = new Map<string, ValidationError[]>();
  let hasErrors = false;

  products.forEach((product) => {
    const productErrors = validateProduct(product);
    if (productErrors.some((e) => e.severity === 'error')) {
      hasErrors = true;
    }
    if (productErrors.length > 0) {
      errorMap.set(product.id, productErrors);
    }
  });

  return { valid: !hasErrors, errors: errorMap };
}

