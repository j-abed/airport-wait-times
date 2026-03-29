export function Skeleton({ className = '' }) {
  return (
    <div className={`bg-surface-700 rounded animate-pulse ${className}`} />
  )
}

export function AirportCardSkeleton() {
  return (
    <div className="bg-surface-800 border border-surface-600 rounded-xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="w-12 h-7 rounded" />
          <div className="space-y-2">
            <Skeleton className="w-40 h-4" />
            <Skeleton className="w-24 h-3" />
          </div>
        </div>
        <Skeleton className="w-20 h-6 rounded-full" />
      </div>
      <div className="space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="space-y-2">
            <Skeleton className="w-3/4 h-3" />
            <Skeleton className="w-full h-1.5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
