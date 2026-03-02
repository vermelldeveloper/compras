import { getStores, getPrices, getProducts } from '@/lib/data';
import { OptimizeView } from '@/components/OptimizeView';

export default async function OptimizePage() {
  const [stores, prices, products] = await Promise.all([
    getStores(),
    getPrices(),
    getProducts(),
  ]);

  return <OptimizeView stores={stores} prices={prices} products={products} />;
}

