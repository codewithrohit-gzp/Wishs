import { useEffect, useState } from 'react'
import defaults from '../data/defaultContent.js'
import filePreset from '../data/preset.json'

const KEY = 'ny2027-settings'

function embedded() {
  try { return JSON.parse(document.getElementById('preset')?.textContent || 'null') } catch { return null }
}
const merge = (a, b) => (b ? { ...a, ...b, theme: { ...a.theme, ...b.theme }, sections: { ...a.sections, ...b.sections } } : a)
export const base = merge(merge(defaults, filePreset), embedded())

export function useSettings() {
  const [settings, setSettings] = useState(() => {
    if (base.locked) return base
    try { return merge(base, JSON.parse(localStorage.getItem(KEY))) } catch { return base }
  })
  const [saveError, setSaveError] = useState(false)
  useEffect(() => {
    if (base.locked) return
    try {
      if (settings === base) localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, JSON.stringify(settings))
      setSaveError(false)
    } catch { setSaveError(true) }
  }, [settings])
  const update = (patch) => setSettings((s) => ({ ...s, ...patch }))
  return { settings, update, reset: () => setSettings(base), saveError }
}
