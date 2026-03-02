import { getStores, getPrices, getProducts } from '@/lib/data';
import { CompareView } from '@/components/CompareView';

export default async function ComparePage() {
  const [stores, prices, products] = await Promise.all([
    getStores(),
    getPrices(),
    getProducts(),
  ]);

  return <CompareView stores={stores} prices={prices} products={products} />;
}

