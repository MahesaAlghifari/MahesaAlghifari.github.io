import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

export type PrototypeVariant = '1' | '2' | '3' | '4' | '5' | '6'
export type UnifiedThemeMode = 'light' | 'dark'

export const PROTOTYPE_STORAGE_KEY = 'mahesa_proto_variant'
export const PROTOTYPE_CHANGE_EVENT = 'mahesa:prototype-variant-change'

export const UNIFIED_THEME_STORAGE_KEY = 'mahesa_06_theme'
export const UNIFIED_THEME_CHANGE_EVENT = 'mahesa:06-theme-change'

export function isPrototypeVariant(value: string | null | undefined): value is PrototypeVariant {
  return (
    value === '1' ||
    value === '2' ||
    value === '3' ||
    value === '4' ||
    value === '5' ||
    value === '6'
  )
}

function isUnifiedThemeMode(value: string | null | undefined): value is UnifiedThemeMode {
  return value === 'light' || value === 'dark'
}

export function getStoredPrototypeVariant(): PrototypeVariant | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(PROTOTYPE_STORAGE_KEY)
    return isPrototypeVariant(raw) ? raw : null
  } catch {
    return null
  }
}

export function persistPrototypeVariant(variant: PrototypeVariant): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PROTOTYPE_STORAGE_KEY, variant)
  } catch {
    // Ignore storage errors in restricted contexts
  }
  window.dispatchEvent(new CustomEvent<PrototypeVariant>(PROTOTYPE_CHANGE_EVENT, { detail: variant }))
}

export function resolvePrototypeVariant(searchParams: URLSearchParams): PrototypeVariant {
  const param = searchParams.get('variant')
  if (isPrototypeVariant(param)) return param
  return getStoredPrototypeVariant() ?? '6'
}

export function usePrototypeVariant(): [PrototypeVariant, (next: PrototypeVariant) => void] {
  const [searchParams, setSearchParams] = useSearchParams()
  const [variant, setVariant] = useState<PrototypeVariant>(() => resolvePrototypeVariant(searchParams))

  useEffect(() => {
    const resolved = resolvePrototypeVariant(searchParams)
    setVariant(resolved)
    const param = searchParams.get('variant')
    if (isPrototypeVariant(param)) {
      try {
        window.localStorage.setItem(PROTOTYPE_STORAGE_KEY, param)
      } catch {
        // Ignore storage errors
      }
    }
  }, [searchParams])

  useEffect(() => {
    const onCustomChange = (event: Event) => {
      const detail = (event as CustomEvent<PrototypeVariant>).detail
      if (isPrototypeVariant(detail)) {
        setVariant(detail)
      }
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === PROTOTYPE_STORAGE_KEY && isPrototypeVariant(event.newValue)) {
        setVariant(event.newValue)
      }
    }
    window.addEventListener(PROTOTYPE_CHANGE_EVENT, onCustomChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(PROTOTYPE_CHANGE_EVENT, onCustomChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const updateVariant = useCallback(
    (next: PrototypeVariant) => {
      setVariant(next)
      persistPrototypeVariant(next)
      const nextParams = new URLSearchParams(searchParams)
      nextParams.set('variant', next)
      setSearchParams(nextParams, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  return [variant, updateVariant]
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
