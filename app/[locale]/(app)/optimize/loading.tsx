import { LoadingSkeleton } from '@/components/LoadingSkeleton';

export default function OptimizeLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <LoadingSkeleton />
    </div>
  );
}

