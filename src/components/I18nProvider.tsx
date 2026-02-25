import { useState, useEffect } from 'react'
import { I18nContext, defaultLanguage, translations } from '../i18n'
import type { Language } from '../i18n/types'

interface I18nProviderProps {
  children: React.ReactNode
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    // Get language from localStorage or default
    const savedLanguage = localStorage.getItem('language') as Language
    return savedLanguage || defaultLanguage
  })

  const t = translations[language]

  useEffect(() => {
    // Save language to localStorage when it changes
    localStorage.setItem('language', language)
  }, [language])

  return (
    <I18nContext.Provider value={{ language, t, setLanguage }}>
      {children}
    </I18nContext.Provider>
  )
}
