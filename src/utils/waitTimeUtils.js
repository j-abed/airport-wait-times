export const THRESHOLDS = {
  low: 15,    // < 15 min → green
  moderate: 30, // 15-30 min → yellow
  // ≥ 30 → red
}

export function getSeverity(minutes) {
  if (minutes < THRESHOLDS.low) return 'green'
  if (minutes < THRESHOLDS.moderate) return 'yellow'
  return 'red'
}

export const SEVERITY_STYLES = {
  green: {
    text: 'text-wait-green',
    bg: 'bg-[rgba(63,185,80,0.15)]',
    border: 'border-wait-green',
    bar: 'bg-wait-green',
    label: 'Low',
  },
  yellow: {
    text: 'text-wait-yellow',
    bg: 'bg-[rgba(210,153,34,0.15)]',
    border: 'border-wait-yellow',
    bar: 'bg-wait-yellow',
    label: 'Moderate',
  },
  red: {
    text: 'text-wait-red',
    bg: 'bg-[rgba(248,81,73,0.15)]',
    border: 'border-wait-red',
    bar: 'bg-wait-red',
    label: 'High',
  },
}

export function getBarWidth(minutes) {
  // 0 → 0%, 60+ → 100%
  return Math.min(100, Math.round((minutes / 60) * 100))
}

export function formatWait(minutes) {
  if (minutes < 1) return '<1 min'
  if (minutes === 1) return '1 min'
  return `${minutes} min`
}

export function getDelta(current, avg) {
  const diff = current - avg
  if (Math.abs(diff) <= 2) return { sign: 'neutral', value: diff }
  return { sign: diff > 0 ? 'above' : 'below', value: Math.abs(diff) }
}

export function getWorstWait(airport, waitData) {
  const ids = [
    ...airport.checkpoints.map(c => c.id),
    ...(airport.customs || []).map(c => c.id),
  ]
  let worst = 0
  for (const id of ids) {
    const entry = waitData[id]
    if (entry && entry.waitMinutes > worst) worst = entry.waitMinutes
  }
  return worst
}
