import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'rectangular' | 'circular' | 'rounded';
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rounded',
  style,
}) => {
  const radiusClass =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rounded'
      ? 'rounded-2xl'
      : 'rounded-none';

  return (
    <div
      style={style}
      className={`relative overflow-hidden bg-neutral-200/80 dark:bg-[#161616] border border-black/[0.04] dark:border-white/[0.04] ${radiusClass} ${className}`}
      aria-hidden="true"
    >
      {/* Subtle, High-End Shimmer Wave Animation */}
      <div
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/[0.05] dark:via-white/[0.05] to-transparent animate-[shimmer_2s_infinite]"
        style={{
          backgroundSize: '200% 100%',
        }}
      />
    </div>
  );
};

export const ServiceDetailSkeleton: React.FC = () => {
  return (
    <div className="py-12 space-y-12 animate-in fade-in duration-300">
      {/* Hero Banner Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 p-6 sm:p-12 shadow-md dark:shadow-2xl space-y-8 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F27D26]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Breadcrumb / Category tags */}
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-28 rounded-full" />
            <Skeleton className="h-7 w-36 rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <Skeleton className="h-12 w-3/4" />
              <Skeleton className="h-5 w-full max-w-2xl" />
              <Skeleton className="h-5 w-4/5 max-w-xl" />

              <div className="pt-4 flex flex-wrap gap-4">
                <Skeleton className="h-12 w-40 rounded-full" />
                <Skeleton className="h-12 w-36 rounded-full" />
              </div>
            </div>

            {/* Quick Metrics Card Skeleton */}
            <div className="lg:col-span-4 w-full">
              <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-[#0D0D0D] border border-black/10 dark:border-white/10 space-y-4">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-10 w-44" />
                <div className="pt-3 border-t border-black/10 dark:border-white/10 space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-64" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="p-6 rounded-2xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 space-y-3 shadow-sm dark:shadow-none">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </section>

      {/* Process Timeline Skeleton */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 space-y-6 shadow-sm dark:shadow-none">
          <Skeleton className="h-7 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-neutral-50 dark:bg-[#0D0D0D] border border-black/10 dark:border-white/10 space-y-2">
                <Skeleton className="h-6 w-12 rounded-md" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const BlogListSkeleton: React.FC = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      {/* Category Pills Skeleton */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {[80, 110, 95, 120, 85].map((w, i) => (
          <Skeleton key={i} className="h-9 rounded-full flex-shrink-0" style={{ width: `${w}px` } as React.CSSProperties} />
        ))}
      </div>

      {/* Blog Cards Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="p-7 rounded-3xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 flex flex-col justify-between space-y-6 shadow-sm dark:shadow-none"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </div>

              <Skeleton className="h-6 w-5/6" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Skeleton className="w-8 h-8 rounded-full" variant="circular" />
                <div className="space-y-1">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-2.5 w-14" />
                </div>
              </div>
              <Skeleton className="h-7 w-20 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;
