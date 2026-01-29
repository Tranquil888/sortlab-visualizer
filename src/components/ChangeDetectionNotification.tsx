import React from 'react'
import type { ChangeDetectionResult } from '../utils/arrayChangeDetector'
import { useI18n } from '../i18n'

interface ChangeDetectionNotificationProps {
  detection: ChangeDetectionResult
  onGenerateNewArray: () => void
  onDismiss: () => void
}

export const ChangeDetectionNotification: React.FC<ChangeDetectionNotificationProps> = ({
  detection,
  onGenerateNewArray,
  onDismiss
}) => {
  const { t } = useI18n()
  
  if (detection.willChange) {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md bg-yellow-50 border border-yellow-200 rounded-lg shadow-lg p-4 dark:bg-yellow-900/20 dark:border-yellow-800">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
            {t.notifications.arrayAlreadySorted}
          </h3>
          <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
            <p>{detection.message}</p>
            {detection.changes && detection.changes.length === 0 && (
              <p className="mt-1">{t.notifications.arrayAlreadySortedDescription}</p>
            )}
          </div>
          <div className="mt-3 flex space-x-2">
            <button
              onClick={onGenerateNewArray}
              className="bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-800 dark:hover:bg-yellow-700 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded text-sm font-medium transition-colors"
            >
              {t.notifications.generateNewArray}
            </button>
            <button
              onClick={onDismiss}
              className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-200 px-3 py-1 rounded text-sm font-medium transition-colors"
            >
              {t.notifications.dismiss}
            </button>
          </div>
        </div>
        <div className="ml-auto pl-3">
          <div className="-mx-1.5 -my-1.5">
            <button
              onClick={onDismiss}
              className="inline-flex rounded-md p-1.5 text-yellow-500 hover:bg-yellow-100 dark:hover:bg-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-200 transition-colors"
            >
              <span className="sr-only">{t.notifications.dismiss}</span>
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
