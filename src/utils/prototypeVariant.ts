import { useCallback, useEffect, useState } from 'react'

export type UnifiedThemeMode = 'light' | 'dark'

export const UNIFIED_THEME_STORAGE_KEY = 'mahesa_06_theme'
export const UNIFIED_THEME_CHANGE_EVENT = 'mahesa:06-theme-change'

function isUnifiedThemeMode(value: string | null | undefined): value is UnifiedThemeMode {
  return value === 'light' || value === 'dark'
}

export function getStoredUnifiedThemeMode(): UnifiedThemeMode {
  if (typeof window === 'undefined') return 'dark'
  try {
    const raw = window.localStorage.getItem(UNIFIED_THEME_STORAGE_KEY)
    return isUnifiedThemeMode(raw) ? raw : 'dark'
  } catch {
    return 'dark'
  }
}

export function persistUnifiedThemeMode(mode: UnifiedThemeMode): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(UNIFIED_THEME_STORAGE_KEY, mode)
  } catch {
    // Ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new CustomEvent<UnifiedThemeMode>(UNIFIED_THEME_CHANGE_EVENT, { detail: mode }))
}

export function useUnifiedThemeMode(): [UnifiedThemeMode, () => void] {
  const [mode, setMode] = useState<UnifiedThemeMode>(() => getStoredUnifiedThemeMode())

  useEffect(() => {
    const onCustomChange = (event: Event) => {
      const detail = (event as CustomEvent<UnifiedThemeMode>).detail
      if (isUnifiedThemeMode(detail)) {
        setMode(detail)
      }
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === UNIFIED_THEME_STORAGE_KEY && isUnifiedThemeMode(event.newValue)) {
        setMode(event.newValue)
      }
    }
    window.addEventListener(UNIFIED_THEME_CHANGE_EVENT, onCustomChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(UNIFIED_THEME_CHANGE_EVENT, onCustomChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next: UnifiedThemeMode = prev === 'dark' ? 'light' : 'dark'
      persistUnifiedThemeMode(next)
      return next
    })
  }, [])

  return [mode, toggleMode]
}
