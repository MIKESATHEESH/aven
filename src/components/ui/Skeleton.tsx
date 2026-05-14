'use client';

export function SkeletonBox({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-[#111] ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.04), transparent)' }} />
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div>
      <SkeletonBox className="aspect-[3/4] w-full" />
      <div className="mt-3 space-y-2">
        <SkeletonBox className="h-5 w-3/4" />
        <SkeletonBox className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
      <SkeletonBox className="aspect-[3/4] w-full" />
      <div className="space-y-5 pt-4">
        <SkeletonBox className="h-4 w-24" />
        <SkeletonBox className="h-10 w-3/4" />
        <SkeletonBox className="h-6 w-1/4" />
        <SkeletonBox className="h-px w-full" />
        <div className="space-y-2">
          <SkeletonBox className="h-3 w-16" />
          <div className="flex gap-2">
            {[1,2,3].map((i) => <SkeletonBox key={i} className="w-7 h-7 rounded-full" />)}
          </div>
        </div>
        <div className="space-y-2">
          <SkeletonBox className="h-3 w-16" />
          <div className="flex gap-2">
            {['XS','S','M','L','XL'].map((s) => <SkeletonBox key={s} className="w-11 h-11" />)}
          </div>
        </div>
        <SkeletonBox className="h-12 w-full" />
        <SkeletonBox className="h-12 w-full" />
      </div>
    </div>
  );
}
