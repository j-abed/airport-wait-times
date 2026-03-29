import { useWaitTimes } from './hooks/useWaitTimes.js'
import { useAirportFilter } from './hooks/useAirportFilter.js'
import { AIRPORTS } from './data/airports.js'
import { Header } from './components/layout/Header.jsx'
import { Footer } from './components/layout/Footer.jsx'
import { StatsBanner } from './components/layout/StatsBanner.jsx'
import { AirportSearch } from './components/search/AirportSearch.jsx'
import { AirportGrid } from './components/airport/AirportGrid.jsx'

export default function App() {
  const { waitData, lastUpdated, isLoading, countdown, isRefreshing, refresh } = useWaitTimes()
  const {
    query, setQuery,
    filter, setFilter,
    sortBy, setSortBy,
    filtered,
  } = useAirportFilter(waitData)

  return (
    <div className="min-h-screen bg-surface-900 text-primary font-sans">
      <Header
        lastUpdated={lastUpdated}
        countdown={countdown}
        isRefreshing={isRefreshing}
        onRefresh={refresh}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero / intro */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-2">
            US Airport Wait Times
          </h1>
          <p className="text-muted text-sm sm:text-base max-w-2xl">
            Live security checkpoint and customs wait times for {AIRPORTS.length} major US airports.
            Updated every 90 seconds. Click any airport to see terminal-level detail.
          </p>
        </div>

        {/* Stats overview */}
        {!isLoading && <StatsBanner waitData={waitData} />}

        {/* Search & Filter */}
        <div className="mb-6">
          <AirportSearch
            query={query}
            setQuery={setQuery}
            filter={filter}
            setFilter={setFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            totalCount={AIRPORTS.length}
            filteredCount={filtered.length}
          />
        </div>

        {/* Airport Grid */}
        <AirportGrid
          airports={filtered}
          waitData={waitData}
          isLoading={isLoading}
        />
      </main>

      <Footer />
    </div>
  )
}
