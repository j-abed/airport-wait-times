import { AirportCard } from './AirportCard.jsx'
import { AirportCardSkeleton } from '../shared/Skeleton.jsx'

export function AirportGrid({ airports, waitData, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <AirportCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (airports.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <svg className="w-12 h-12 text-surface-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <p className="text-primary font-medium">No airports found</p>
        <p className="text-muted text-sm mt-1">Try a different search term or filter</p>
      </div>
    )
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
      aria-live="polite"
      aria-label="Airport wait times"
    >
      {airports.map(airport => (
        <AirportCard
          key={airport.id}
          airport={airport}
          waitData={waitData}
        />
      ))}
    </div>
  )
}
