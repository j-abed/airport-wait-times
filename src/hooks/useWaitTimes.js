import { useState, useEffect, useCallback } from 'react'
import { generateAllWaitTimes } from '../data/mockGenerator.js'

const REFRESH_INTERVAL = 90 // seconds

export function useWaitTimes() {
  const [waitData, setWaitData] = useState({})
  const [lastUpdated, setLastUpdated] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [countdown, setCountdown] = useState(REFRESH_INTERVAL)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const refresh = useCallback(() => {
    setIsRefreshing(true)
    setWaitData(generateAllWaitTimes())
    setLastUpdated(Date.now())
    setCountdown(REFRESH_INTERVAL)
    setTimeout(() => setIsRefreshing(false), 600)
  }, [])

  // Initial load with simulated delay
  useEffect(() => {
    const t = setTimeout(() => {
      setWaitData(generateAllWaitTimes())
      setLastUpdated(Date.now())
      setIsLoading(false)
      setCountdown(REFRESH_INTERVAL)
    }, 900)
    return () => clearTimeout(t)
  }, [])

  // Auto-refresh every 90 seconds
  useEffect(() => {
    if (isLoading) return
    const interval = setInterval(refresh, REFRESH_INTERVAL * 1000)
    return () => clearInterval(interval)
  }, [isLoading, refresh])

  // Countdown ticker
  useEffect(() => {
    if (isLoading) return
    const ticker = setInterval(() => {
      setCountdown(prev => (prev <= 1 ? REFRESH_INTERVAL : prev - 1))
    }, 1000)
    return () => clearInterval(ticker)
  }, [isLoading])

  return { waitData, lastUpdated, isLoading, countdown, isRefreshing, refresh }
}
