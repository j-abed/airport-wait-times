import { AIRPORTS } from './airports.js'

// Time-of-day multipliers (index = hour 0-23)
const HOUR_MULTIPLIERS = [
  0.3, 0.2, 0.2, 0.2, 0.3, 0.5,  // 0-5: night/very early
  0.9, 1.4, 1.5, 1.2, 1.0, 1.0,  // 6-11: morning rush peaks at 7-8
  1.1, 1.0, 0.9, 1.2, 1.6, 1.7,  // 12-17: afternoon builds to rush at 16-17
  1.5, 1.2, 1.0, 0.8, 0.6, 0.4,  // 18-23: evening winds down
]

// Base wait minutes before multipliers
const BASE_WAIT = 12

// Historical averages per hour (used for comparison, stable reference)
const HISTORICAL_AVG_BY_HOUR = HOUR_MULTIPLIERS.map(m => Math.round(BASE_WAIT * m))

// Custom/passport control tends to be longer
const CUSTOMS_MULTIPLIER = 1.8
const FOREIGN_NATIONAL_EXTRA = 1.4

function getTimeOfDayMultiplier() {
  const now = new Date()
  const hour = now.getHours()
  const minute = now.getMinutes()
  // Interpolate between hours for smooth transitions
  const current = HOUR_MULTIPLIERS[hour]
  const next = HOUR_MULTIPLIERS[(hour + 1) % 24]
  return current + (next - current) * (minute / 60)
}

function generateWait(sizeFactor, extraMultiplier = 1) {
  const todMult = getTimeOfDayMultiplier()
  const base = BASE_WAIT * sizeFactor * todMult * extraMultiplier
  const jitter = (Math.random() * 10 - 5) // ±5 min jitter
  return Math.max(1, Math.round(base + jitter))
}

function getHistoricalAvg(sizeFactor, extraMultiplier = 1) {
  const hour = new Date().getHours()
  return Math.round(HISTORICAL_AVG_BY_HOUR[hour] * sizeFactor * extraMultiplier)
}

export function generateAllWaitTimes() {
  const data = {}
  const now = Date.now()

  for (const airport of AIRPORTS) {
    for (const cp of airport.checkpoints) {
      const wait = generateWait(airport.sizeFactor)
      const avg = getHistoricalAvg(airport.sizeFactor)
      data[cp.id] = {
        waitMinutes: wait,
        historicalAvgMinutes: avg,
        lastUpdated: now - Math.floor(Math.random() * 120_000), // within last 2 min
      }
    }

    if (airport.customs) {
      for (const cp of airport.customs) {
        const isForeign = cp.id.endsWith('-foreign')
        const extra = CUSTOMS_MULTIPLIER * (isForeign ? FOREIGN_NATIONAL_EXTRA : 1)
        const wait = generateWait(airport.sizeFactor, extra)
        const avg = getHistoricalAvg(airport.sizeFactor, extra)
        data[cp.id] = {
          waitMinutes: wait,
          historicalAvgMinutes: avg,
          lastUpdated: now - Math.floor(Math.random() * 120_000),
        }
      }
    }
  }

  return data
}
