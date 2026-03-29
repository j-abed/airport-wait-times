import { formatRelativeTime, formatTime } from '../../utils/timeUtils.js'

export function Header({ lastUpdated, countdown, isRefreshing, onRefresh }) {
  return (
    <header className="border-b border-surface-600 bg-surface-800 bg-opacity-80 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent-blue-dim border border-accent-blue border-opacity-30 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-accent-blue" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
              </svg>
            </div>
            <div>
              <div className="font-bold text-primary leading-none">AirWait</div>
              <div className="text-[11px] text-muted">US Airport Security & Customs</div>
            </div>
          </div>

          {/* Right: status indicators */}
          <div className="flex items-center gap-4">
            {lastUpdated && (
              <div className="hidden sm:flex items-center gap-2 text-xs text-muted">
                <span>Updated {formatRelativeTime(lastUpdated)}</span>
                <span className="text-surface-600">·</span>
                <span className="text-surface-500">Next in {countdown}s</span>
              </div>
            )}

            <button
              onClick={onRefresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-700 hover:bg-surface-600 border border-surface-600 text-xs text-muted hover:text-primary transition-colors"
              title="Refresh wait times"
            >
              <svg
                className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${isRefreshing ? 'bg-wait-yellow animate-pulse' : 'bg-wait-green animate-pulse-slow'}`} />
              <span className="text-xs text-muted hidden md:inline">
                {isRefreshing ? 'Updating...' : 'Live'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
