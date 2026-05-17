import { useI18n } from '../i18n'

interface CustomAlgorithmPanelProps {
  onCodeChange: (code: string) => void
  onTestAlgorithm: () => void
  onUseCustomAlgorithm: () => void
  isTesting: boolean
  testResult: { success: boolean; message: string } | null
  isVisible: boolean
  code: string
}

export default function CustomAlgorithmPanel({
  onCodeChange,
  onTestAlgorithm,
  onUseCustomAlgorithm,
  isTesting,
  testResult,
  isVisible,
  code
}: CustomAlgorithmPanelProps) {
  const { t } = useI18n()

  const handleCodeChange = (newCode: string) => {
    onCodeChange(newCode)
  }

  if (!isVisible) return null

  return (
    <div className="ui-panel space-y-3">
      <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
        {t.customAlgorithm?.title || 'Custom Algorithm'}
      </h3>

      <div className="text-sm text-neutral-700 dark:text-neutral-400">
        {t.customAlgorithm?.description || 'Write your own sorting algorithm in JavaScript'}
      </div>

      <textarea
        value={code}
        onChange={(e) => handleCodeChange(e.target.value)}
        className="ui-textarea h-96 font-mono text-sm"
        placeholder={t.customAlgorithm?.placeholder || 'Write your JavaScript code here...'}
        spellCheck={false}
      />

      <div className="flex gap-2">
        <button
          onClick={onTestAlgorithm}
          disabled={isTesting}
          className="ui-btn disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isTesting ? (t.customAlgorithm?.testing || 'Testing...') : (t.customAlgorithm?.test || 'Test Algorithm')}
        </button>

        {testResult?.success && (
          <button onClick={onUseCustomAlgorithm} className="ui-btn">
            {t.customAlgorithm?.visualize || 'Visualize Algorithm'}
          </button>
        )}
      </div>

      {testResult && (
        <div className={`text-sm ${testResult.success ? 'ui-message' : 'ui-message-error'}`}>
          {testResult.message}
        </div>
      )}

      <div className="text-xs text-neutral-600 dark:text-neutral-400">
        <p className="font-bold mb-1">{t.customAlgorithm?.instructions || 'Instructions:'}</p>
        <ul className="list-disc list-inside space-y-1">
          <li>{t.customAlgorithm?.instruction1 || 'Function name should be "customSort"'}</li>
          <li>{t.customAlgorithm?.instruction2 || 'Return an array of sorting steps'}</li>
          <li>{t.customAlgorithm?.instruction3 || 'Each step should include: array, action, indices'}</li>
          <li>{t.customAlgorithm?.instruction4 || 'Supported actions: compare, swap, move'}</li>
        </ul>
      </div>
    </div>
  )
}
