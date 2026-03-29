import { AIRPORTS } from '../../data/airports.js'
import { getWorstWait, getSeverity } from '../../utils/waitTimeUtils.js'

export function StatsBanner({ waitData }) {
  if (!waitData || Object.keys(waitData).length === 0) return null

  let greenCount = 0, yellowCount = 0, redCount = 0
  let totalWait = 0
  let count = 0

  for (const airport of AIRPORTS) {
    const worst = getWorstWait(airport, waitData)
    const sev = getSeverity(worst)
    if (sev === 'green') greenCount++
    else if (sev === 'yellow') yellowCount++
    else redCount++
    totalWait += worst
    count++
  }

  const avgWait = count > 0 ? Math.round(totalWait / count) : 0

  const stats = [
    {
      label: 'Low Wait',
      value: greenCount,
      unit: 'airports',
      color: 'text-wait-green',
      bg: 'bg-[rgba(63,185,80,0.08)]',
      border: 'border-[rgba(63,185,80,0.2)]',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      label: 'Moderate Wait',
      value: yellowCount,
      unit: 'airports',
      color: 'text-wait-yellow',
      bg: 'bg-[rgba(210,153,34,0.08)]',
      border: 'border-[rgba(210,153,34,0.2)]',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      label: 'High Wait',
      value: redCount,
      unit: 'airports',
      color: 'text-wait-red',
      bg: 'bg-[rgba(248,81,73,0.08)]',
      border: 'border-[rgba(248,81,73,0.2)]',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      ),
    },
    {
      label: 'Avg Longest Wait',
      value: avgWait,
      unit: 'min',
      color: 'text-primary',
      bg: 'bg-surface-700',
      border: 'border-surface-600',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {stats.map(s => (
        <div
          key={s.label}
          className={`rounded-xl border px-4 py-3 ${s.bg} ${s.border}`}
        >
          <div className={`flex items-center gap-2 ${s.color} mb-1`}>
            {s.icon}
            <span className="text-xs font-medium">{s.label}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold tabular-nums ${s.color}`}>{s.value}</span>
            <span className="text-xs text-muted">{s.unit}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
