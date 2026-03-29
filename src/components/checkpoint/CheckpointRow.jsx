import { WaitBar } from '../shared/WaitBar.jsx'
import { getDelta, formatWait, getSeverity, SEVERITY_STYLES } from '../../utils/waitTimeUtils.js'
import { formatRelativeTime } from '../../utils/timeUtils.js'

export function CheckpointRow({ name, data, hasPrecheck = false, isCustoms = false }) {
  if (!data) return null

  const { waitMinutes, historicalAvgMinutes, lastUpdated } = data
  const severity = getSeverity(waitMinutes)
  const styles = SEVERITY_STYLES[severity]
  const delta = getDelta(waitMinutes, historicalAvgMinutes)

  return (
    <div className="group py-3 border-b border-surface-600 last:border-0">
      <div className="flex items-start justify-between gap-4 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm text-primary font-medium truncate">{name}</span>
          <div className="flex items-center gap-1 shrink-0">
            {hasPrecheck && !isCustoms && (
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-accent-blue-dim text-accent-blue border border-accent-blue border-opacity-30">
                PRE✓
              </span>
            )}
            {isCustoms && (
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-surface-700 text-muted border border-surface-600">
                CBP
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right">
            <span className={`text-2xl font-bold tabular-nums ${styles.text}`}>
              {waitMinutes}
            </span>
            <span className="text-xs text-muted ml-0.5">min</span>
          </div>
        </div>
      </div>

      <WaitBar minutes={waitMinutes} className="mb-2" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span>Avg: {historicalAvgMinutes} min</span>
          {delta.sign !== 'neutral' && (
            <span className={delta.sign === 'above' ? 'text-wait-red' : 'text-wait-green'}>
              {delta.sign === 'above' ? '▲' : '▼'} {delta.value} min {delta.sign} avg
            </span>
          )}
          {delta.sign === 'neutral' && (
            <span className="text-muted">≈ avg</span>
          )}
        </div>
        <span className="text-[11px] text-muted">{formatRelativeTime(lastUpdated)}</span>
      </div>
    </div>
  )
}
