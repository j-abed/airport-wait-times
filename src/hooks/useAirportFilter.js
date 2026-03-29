import { useState, useMemo } from 'react'
import { AIRPORTS } from '../data/airports.js'
import { getWorstWait } from '../utils/waitTimeUtils.js'

export function useAirportFilter(waitData) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all') // 'all' | 'international' | 'domestic'
  const [sortBy, setSortBy] = useState('wait') // 'wait' | 'alpha'

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()

    let list = AIRPORTS.filter(a => {
      if (filter === 'international' && !a.hasCustoms) return false
      if (filter === 'domestic' && a.hasCustoms) return false
      if (!q) return true
      return (
        a.iata.toLowerCase().includes(q) ||
        a.name.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q) ||
        a.state.toLowerCase().includes(q)
      )
    })

    if (sortBy === 'wait') {
      list = [...list].sort((a, b) => {
        const wa = getWorstWait(a, waitData)
        const wb = getWorstWait(b, waitData)
        return wb - wa // descending: longest wait first
      })
    } else {
      list = [...list].sort((a, b) => a.city.localeCompare(b.city))
    }

    return list
  }, [query, filter, sortBy, waitData])

  return { query, setQuery, filter, setFilter, sortBy, setSortBy, filtered }
}
