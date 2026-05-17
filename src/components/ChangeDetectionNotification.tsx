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
    <div className="fixed top-4 right-4 z-50 max-w-md ui-panel">
      <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
        {t.notifications.arrayAlreadySorted}
      </h3>
      <div className="mt-2 text-sm text-neutral-800 dark:text-neutral-300">
        <p>{detection.message}</p>
        {detection.changes && detection.changes.length === 0 && (
          <p className="mt-1">{t.notifications.arrayAlreadySortedDescription}</p>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={onGenerateNewArray} className="ui-btn text-sm">
          {t.notifications.generateNewArray}
        </button>
        <button onClick={onDismiss} className="ui-btn text-sm">
          {t.notifications.dismiss}
        </button>
      </div>
    </div>
  )
}
