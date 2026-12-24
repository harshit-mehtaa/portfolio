import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

function systemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function apply(theme) {
  document.documentElement.dataset.theme = theme
}

export default function useTheme() {
  // 'system' means follow the OS; stored preference wins otherwise.
  const [preference, setPreference] = useState(
    () => localStorage.getItem(STORAGE_KEY) || 'system',
  )
  const [resolved, setResolved] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && stored !== 'system' ? stored : systemTheme()
  })

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const sync = () => {
      const stored = localStorage.getItem(STORAGE_KEY)
      const next = stored && stored !== 'system' ? stored : systemTheme()
      setResolved(next)
      apply(next)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const setTheme = (value) => {
    setPreference(value)
    if (value === 'system') {
      localStorage.removeItem(STORAGE_KEY)
    } else {
      localStorage.setItem(STORAGE_KEY, value)
    }
    const next = value === 'system' ? systemTheme() : value
    setResolved(next)
    apply(next)
  }

  return { preference, resolved, setTheme }
}