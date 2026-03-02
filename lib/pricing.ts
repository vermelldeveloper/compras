import type { CartItem, Price, StoreTotals, OptimizedSplit } from './types';

export function computeSingleStoreTotals(
  cart: CartItem[],
  allPrices: Price[],
  storeIds: string[]
): StoreTotals[] {
  return storeIds.map(storeId => {
    let total = 0;
    let foundCount = 0;
    const missingProducts: string[] = [];
    const items: { productId: string; variantId: string; price: number; quantity: number }[] = [];

    cart.forEach(cartItem => {
      // Look for the specific variant the user selected, but in this store
      // If the variant is from another store, find the cheapest variant in this store
      let priceEntry = allPrices.find(
        p => p.variantId === cartItem.variantId && p.storeId === storeId
      );

      // If the selected variant is not available in this store, find cheapest alternative
      if (!priceEntry) {
        const storeVariants = allPrices.filter(
          p => p.productId === cartItem.productId && p.storeId === storeId
        );
        if (storeVariants.length > 0) {
          priceEntry = storeVariants.sort((a, b) => a.price - b.price)[0];
        }
      }
      
      if (priceEntry) {
        const itemTotal = priceEntry.price * cartItem.quantity;
        total += itemTotal;
        foundCount++;
        items.push({
          productId: cartItem.productId,
          variantId: priceEntry.variantId,
          price: priceEntry.price,
          quantity: cartItem.quantity
        });
      } else {
        missingProducts.push(cartItem.productId);
      }
    });

    return {
      storeId,
      total,
      coverage: {
        found: foundCount,
        total: cart.length
      },
      missingProducts,
      items
    };
  });
}

export function computeBestSingleStore(storeTotals: StoreTotals[]): StoreTotals | null {
  if (storeTotals.length === 0) return null;

  // Sort by coverage (found/total) desc, then by total asc
  const sorted = [...storeTotals].sort((a, b) => {
    const coverageA = a.coverage.found / a.coverage.total;
    const coverageB = b.coverage.found / b.coverage.total;
    
    if (coverageB !== coverageA) {
      return coverageB - coverageA;
    }
    
    return a.total - b.total;
  });

  return sorted[0];
}

export function computeOptimizedSplit(
  cart: CartItem[],
  allPrices: Price[],
  storeIds: string[],
  maxStores: number = 2,
  penaltyPerExtraStore: number = 0
): OptimizedSplit {
  // For each cart item, find the cheapest variant across all stores
  const productStoreMap = new Map<string, { storeId: string; variantId: string; price: number }>();

  cart.forEach(cartItem => {
    let cheapestVariant: { storeId: string; variantId: string; price: number } | null = null;

    // Get all variants for this product across all stores
    const productVariants = allPrices.filter(p => p.productId === cartItem.productId);

    productVariants.forEach(variant => {
      if (storeIds.includes(variant.storeId)) {
        if (!cheapestVariant || variant.price < cheapestVariant.price) {
          cheapestVariant = {
            storeId: variant.storeId,
            variantId: variant.variantId,
            price: variant.price
          };
        }
      }
    });

    if (cheapestVariant) {
      productStoreMap.set(cartItem.productId, cheapestVariant);
    }
  });

  // Group by stores
  const storeGroups = new Map<string, { productId: string; variantId: string; quantity: number; price: number }[]>();
  
  cart.forEach(cartItem => {
    const cheapest = productStoreMap.get(cartItem.productId);
    if (cheapest) {
      const existing = storeGroups.get(cheapest.storeId) || [];
      existing.push({
        productId: cartItem.productId,
        variantId: cheapest.variantId,
        quantity: cartItem.quantity,
        price: cheapest.price
      });
      storeGroups.set(cheapest.storeId, existing);
    }
  });

  // Sort stores by total value (desc) to prioritize the most important stores
  const sortedStores = Array.from(storeGroups.entries())
    .map(([storeId, items]) => ({
      storeId,
      items,
      storeTotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    }))
    .sort((a, b) => b.storeTotal - a.storeTotal);

  // Limit to maxStores
  const selectedStores = sortedStores.slice(0, maxStores);
  
  // Calculate total
  let total = 0;
  selectedStores.forEach(store => {
    total += store.storeTotal;
  });

  // Add penalty
  const numExtraStores = Math.max(0, selectedStores.length - 1);
  const penalty = numExtraStores * penaltyPerExtraStore;
  total += penalty;

  return {
    stores: selectedStores.map(s => s.storeId),
    total,
    savings: 0, // Will be calculated later with reference
    plan: selectedStores
  };
}

export function computeOptimizedSplitWithReference(
  cart: CartItem[],
  allPrices: Price[],
  storeIds: string[],
  maxStores: number,
  penaltyPerExtraStore: number,
  bestSingleStoreTotal: number
): OptimizedSplit {
  const result = computeOptimizedSplit(cart, allPrices, storeIds, maxStores, penaltyPerExtraStore);
  result.savings = Math.max(0, bestSingleStoreTotal - result.total);
  return result;
}

