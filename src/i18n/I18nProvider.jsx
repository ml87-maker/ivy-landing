import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { translations, supportedLangs, langFromCountry } from './translations'

const I18nContext = createContext()

const STORAGE_KEY = 'ivy-lang'

function detectLang() {
  // 1. Stored preference
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && supportedLangs.includes(stored)) return stored
  } catch {}

  // 2. Browser language
  try {
    const nav = navigator.language || navigator.userLanguage
    if (nav) {
      const code = nav.split('-')[0].toLowerCase()
      if (supportedLangs.includes(code)) return code
    }
  } catch {}

  // 3. Default to English
  return 'en'
}

async function detectLangByIP(setLang) {
  try {
    const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) })
    const data = await res.json()
    if (data.country_code) {
      const lang = langFromCountry(data.country_code)
      if (lang) {
        // Only override if user has no explicit stored preference
        try {
          const stored = localStorage.getItem(STORAGE_KEY)
          if (stored && supportedLangs.includes(stored)) return // user preference wins
        } catch {}
        setLang(lang)
        try { localStorage.setItem(STORAGE_KEY, lang) } catch {}
      }
    }
  } catch {
    // IP detection failed silently — keep current
  }
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(detectLang)

  const setLang = useCallback((newLang) => {
    if (supportedLangs.includes(newLang)) {
      setLangState(newLang)
      try { localStorage.setItem(STORAGE_KEY, newLang) } catch {}
    }
  }, [])

  // IP-based detection on first mount
  useEffect(() => {
    detectLangByIP(setLang)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const t = useCallback((key) => {
    return translations[lang]?.[key] || translations.en[key] || key
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}