import { useSyncExternalStore } from 'react'

export type SiteLanguage = 'en' | 'id'

export const SITE_LANG_STORAGE_KEY = 'mahesa_lang'

const listeners = new Set<() => void>()

function isSiteLanguage(value: string | null | undefined): value is SiteLanguage {
  return value === 'en' || value === 'id'
}

export function getStoredSiteLanguage(): SiteLanguage {
  if (typeof window === 'undefined') return 'en'
  try {
    const raw = window.localStorage.getItem(SITE_LANG_STORAGE_KEY)
    return isSiteLanguage(raw) ? raw : 'en'
  } catch {
    return 'en'
  }
}

let currentLanguage: SiteLanguage = getStoredSiteLanguage()

function applyDocumentLanguage(lang: SiteLanguage): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang
  }
}

function notifyListeners(): void {
  for (const listener of listeners) {
    listener()
  }
}

applyDocumentLanguage(currentLanguage)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event: StorageEvent) => {
    if (event.key === SITE_LANG_STORAGE_KEY && isSiteLanguage(event.newValue)) {
      if (event.newValue !== currentLanguage) {
        currentLanguage = event.newValue
        applyDocumentLanguage(currentLanguage)
        notifyListeners()
      }
    }
  })
}

export function persistSiteLanguage(lang: SiteLanguage): void {
  currentLanguage = lang
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SITE_LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }
  applyDocumentLanguage(lang)
  notifyListeners()
}

export function setSiteLanguage(next?: SiteLanguage): void {
  const resolved: SiteLanguage =
    next && isSiteLanguage(next) ? next : currentLanguage === 'en' ? 'id' : 'en'
  if (resolved === currentLanguage) return
  persistSiteLanguage(resolved)
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): SiteLanguage {
  return currentLanguage
}

function getServerSnapshot(): SiteLanguage {
  return 'en'
}

export function useSiteLanguage(): [SiteLanguage, (next?: SiteLanguage) => void] {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  return [lang, setSiteLanguage]
}

export function pickLang<T>(lang: SiteLanguage, copy: { en: T; id: T }): T {
  return lang === 'id' ? copy.id : copy.en
}
