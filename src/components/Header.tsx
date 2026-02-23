import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n'
import type { Language } from '../i18n/types'

interface HeaderProps {
  isDark?: boolean
  onThemeToggle?: () => void
}

export default function Header({ isDark = false, onThemeToggle }: HeaderProps) {
  const { language, t, setLanguage } = useI18n()
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)
  const languageMenuRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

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

  const isHubPage = location.pathname === '/'

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md px-4 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center">
          {isHubPage ? (
            <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
              AlgoSmith
            </h1>
          ) : (
            <Link 
              to="/" 
              className="text-2xl font-bold text-gray-800 dark:text-gray-100 hover:text-green-600 dark:hover:text-green-400 transition-colors"
            >
              AlgoSmith
            </Link>
          )}
        </div>
        
        <div className="flex gap-2">
          <div className="relative" ref={languageMenuRef}>
            <button
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-lg"
              aria-label={t.header.languageToggle}
              title={t.header.languageToggle}
            >
              {t.header.languageToggle}
            </button>
            {showLanguageMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-700 rounded-md shadow-lg z-10">
                <button
                  onClick={() => handleLanguageChange('en')}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-600 rounded-t-md ${
                    language === 'en' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' : 'text-gray-800 dark:text-gray-200'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => handleLanguageChange('ru')}
                  className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 dark:hover:bg-gray-600 rounded-b-md ${
                    language === 'ru' ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' : 'text-gray-800 dark:text-gray-200'
                  }`}
                >
                  Русский
                </button>
              </div>
            )}
          </div>
          
          {onThemeToggle && (
            <button
              onClick={onThemeToggle}
              className="px-3 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-lg"
              aria-label="Toggle theme"
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? t.header.themeToggle.light : t.header.themeToggle.dark}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

