import { useState, useEffect, useRef } from 'react'
import { useI18n } from '../i18n'
import type { Language } from '../i18n/types'

interface HeaderProps {
  isDark: boolean
  onThemeToggle: () => void
}

export default function Header({ isDark, onThemeToggle }: HeaderProps) {
  const { language, t, setLanguage } = useI18n()
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const languageMenuRef = useRef<HTMLDivElement>(null)

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage)
    setShowLanguageMenu(false)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setShowLanguageMenu(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <header className="ui-header">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
          {t.header.title}
        </h1>
        <div className="flex gap-1">
          <div className="relative" ref={languageMenuRef}>
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="ui-btn"
              aria-label={t.header.languageToggle}
            >
              {t.header.languageToggle}
            </button>
            {showLanguageMenu && (
              <div className="absolute right-0 mt-0 w-32 border border-neutral-600 bg-neutral-200 z-10 dark:border-neutral-500 dark:bg-neutral-800">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`w-full px-3 py-1 text-left text-sm hover:bg-neutral-300 dark:hover:bg-neutral-700 ${
                    language === 'en' ? 'ui-btn-active' : 'text-neutral-900 dark:text-neutral-200'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => handleLanguageChange('ru')}
                  className={`w-full px-3 py-1 text-left text-sm hover:bg-neutral-300 dark:hover:bg-neutral-700 ${
                    language === 'ru' ? 'ui-btn-active' : 'text-neutral-900 dark:text-neutral-200'
                  }`}
                >
                  Русский
                </button>
              </div>
            )}
          </div>
          <button
            onClick={onThemeToggle}
            className="ui-btn"
            aria-label="Toggle theme"
          >
            {isDark ? t.header.themeToggle.light : t.header.themeToggle.dark}
          </button>
        </div>
      </div>
    </header>
  )
}
