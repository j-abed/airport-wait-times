import { useState } from 'react'
import { CheckpointList } from '../checkpoint/CheckpointList.jsx'
import { CustomsSection } from '../checkpoint/CustomsSection.jsx'
import { StatusPill } from '../shared/StatusPill.jsx'
import { WaitBar } from '../shared/WaitBar.jsx'
import { getWorstWait, getSeverity, SEVERITY_STYLES } from '../../utils/waitTimeUtils.js'

export function AirportCard({ airport, waitData }) {
  const [expanded, setExpanded] = useState(false)

  const worstWait = getWorstWait(airport, waitData)
  const severity = getSeverity(worstWait)
  const styles = SEVERITY_STYLES[severity]

  // Compute per-checkpoint summary for collapsed view
  const allCheckpoints = [
    ...airport.checkpoints,
    ...(airport.customs || []),
  ]
  const avgWait = allCheckpoints.length > 0
    ? Math.round(
        allCheckpoints.reduce((sum, cp) => {
          const d = waitData[cp.id]
          return sum + (d ? d.waitMinutes : 0)
        }, 0) / allCheckpoints.length
      )
    : 0

  return (
    <div
      className={`bg-surface-800 border rounded-xl transition-all duration-200
        ${expanded ? 'border-surface-500 shadow-lg shadow-black/20' : 'border-surface-600 hover:border-surface-500'}
      `}
    >
      {/* Card Header */}
      <button
        className="w-full text-left p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-xl"
        onClick={() => setExpanded(e => !e)}
        aria-expanded={expanded}
      >
        <div className="flex items-start justify-between gap-3">
          {/* Left: IATA + name */}
          <div className="flex items-center gap-3 min-w-0">
            <div className={`font-mono font-bold text-lg px-2.5 py-1 rounded-lg border ${styles.border} ${styles.bg} ${styles.text} shrink-0`}>
              {airport.iata}
            </div>
            <div className="min-w-0">
              <div className="font-semibold text-primary text-sm leading-tight truncate">
                {airport.name}
              </div>
              <div className="text-xs text-muted mt-0.5 flex items-center gap-1.5">
                <span>{airport.city}, {airport.state}</span>
                {airport.isHub && (
                  <span className="px-1.5 py-0.5 text-[10px] rounded bg-accent-blue-dim text-accent-blue font-semibold">HUB</span>
                )}
                {airport.hasCustoms && (
                  <span className="px-1.5 py-0.5 text-[10px] rounded bg-surface-700 text-muted font-semibold">INTL</span>
                )}
              </div>
            </div>
          </div>

          {/* Right: worst wait + chevron */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <StatusPill minutes={worstWait} />
              <div className="text-xs text-muted mt-1 text-right">
                up to <span className={`font-semibold ${styles.text}`}>{worstWait} min</span>
              </div>
            </div>
            <svg
              className={`w-4 h-4 text-muted transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Mini progress bar preview */}
        {!expanded && (
          <div className="mt-3">
            <WaitBar minutes={worstWait} />
          </div>
        )}
      </button>

      {/* Expanded Content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-4 animate-fade-in border-t border-surface-600 pt-4">
          <CheckpointList
            checkpoints={airport.checkpoints}
            waitData={waitData}
          />
          {airport.hasCustoms && airport.customs && (
            <CustomsSection
              customs={airport.customs}
              waitData={waitData}
            />
          )}
        </div>
      )}
    </div>
  )
}
