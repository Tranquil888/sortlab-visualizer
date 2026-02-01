import { createContext, useContext } from 'react'
import type { Language, Translation } from './types'
import { en } from './en'
import { ru } from './ru'

export const translations: Record<Language, Translation> = {
  en,
  ru,
}

export const defaultLanguage: Language = 'en'

export const I18nContext = createContext<{
  language: Language
  t: Translation
  setLanguage: (language: Language) => void
}>({
  language: defaultLanguage,
  t: translations[defaultLanguage],
  setLanguage: () => {},
})

export const useI18n = () => {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
