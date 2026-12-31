import { useEffect, useState } from 'react'

export const NEW_YEAR = Date.parse('2027-01-01T00:00:00+05:30')

export function useCountdown(target = NEW_YEAR) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const s = Math.max(0, Math.ceil((target - now) / 1000))
  return { now, done: s === 0, days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }
}
