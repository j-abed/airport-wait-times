import { getSeverity, SEVERITY_STYLES, getBarWidth } from '../../utils/waitTimeUtils.js'

export function WaitBar({ minutes, className = '' }) {
  const severity = getSeverity(minutes)
  const styles = SEVERITY_STYLES[severity]
  const width = getBarWidth(minutes)

  return (
    <div className={`w-full bg-surface-700 rounded-full h-1.5 overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${styles.bar}`}
        style={{ width: `${width}%` }}
        role="progressbar"
        aria-valuenow={minutes}
        aria-valuemin={0}
        aria-valuemax={60}
        aria-label={`${minutes} minute wait`}
      />
    </div>
  )
}
