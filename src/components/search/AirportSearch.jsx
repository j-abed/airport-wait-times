export function AirportSearch({ query, setQuery, filter, setFilter, sortBy, setSortBy, totalCount, filteredCount }) {
  const filters = [
    { value: 'all', label: 'All Airports' },
    { value: 'international', label: 'International' },
    { value: 'domestic', label: 'Domestic Only' },
  ]

  const sorts = [
    { value: 'wait', label: 'Longest Wait First' },
    { value: 'alpha', label: 'Alphabetical' },
  ]

  return (
    <div className="space-y-3">
      {/* Search input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search by airport name, code, or city..."
          className="w-full pl-9 pr-4 py-2.5 bg-surface-700 border border-surface-600 rounded-lg text-primary placeholder:text-muted text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-colors"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-3 flex items-center text-muted hover:text-primary"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filter chips + sort + count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {filters.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 ${
                filter === f.value
                  ? 'bg-accent-blue text-surface-900 font-semibold'
                  : 'bg-surface-700 text-muted hover:text-primary hover:bg-surface-600 border border-surface-600'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-muted">
            {filteredCount === totalCount
              ? `${totalCount} airports`
              : `${filteredCount} of ${totalCount} airports`}
          </span>
          <div className="flex items-center gap-1.5">
            <svg className="w-3 h-3 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
            </svg>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-surface-700 border border-surface-600 text-xs text-muted rounded px-2 py-1 focus:outline-none focus:border-accent-blue"
            >
              {sorts.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
