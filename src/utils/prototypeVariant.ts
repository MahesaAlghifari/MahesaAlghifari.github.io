import { useSyncExternalStore } from 'react'

export type UnifiedThemeMode = 'light' | 'dark'

export const UNIFIED_THEME_STORAGE_KEY = 'mahesa_theme'

const listeners = new Set<() => void>()

function isUnifiedThemeMode(value: string | null | undefined): value is UnifiedThemeMode {
  return value === 'light' || value === 'dark'
}

export function getStoredUnifiedThemeMode(): UnifiedThemeMode {
  if (typeof window === 'undefined') return 'light'
  try {
    const raw = window.localStorage.getItem(UNIFIED_THEME_STORAGE_KEY)
    return isUnifiedThemeMode(raw) ? raw : 'light'
  } catch {
    return 'light'
  }
}

let currentMode: UnifiedThemeMode = getStoredUnifiedThemeMode()

function applyDocumentTheme(mode: UnifiedThemeMode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = mode
  }
}

function notifyListeners(): void {
  for (const listener of listeners) {
    listener()
  }
}

applyDocumentTheme(currentMode)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event: StorageEvent) => {
    if (event.key === UNIFIED_THEME_STORAGE_KEY && isUnifiedThemeMode(event.newValue)) {
      if (event.newValue !== currentMode) {
        currentMode = event.newValue
        applyDocumentTheme(currentMode)
        notifyListeners()
      }
    }
  })
}

export function persistUnifiedThemeMode(mode: UnifiedThemeMode): void {
  currentMode = mode
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(UNIFIED_THEME_STORAGE_KEY, mode)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  applyDocumentTheme(mode)
  notifyListeners()
}

export function toggleUnifiedTheme(): void {
  const next: UnifiedThemeMode = currentMode === 'dark' ? 'light' : 'dark'
  persistUnifiedThemeMode(next)
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): UnifiedThemeMode {
  return currentMode
}

function getServerSnapshot(): UnifiedThemeMode {
  return 'light'
}

export function useUnifiedThemeMode(): [UnifiedThemeMode, () => void] {
  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return [mode, toggleUnifiedTheme]
}
