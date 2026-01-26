import { useState } from 'react'
import { useI18n } from '../i18n'

interface CustomAlgorithmPanelProps {
  onCodeChange: (code: string) => void
  onTestAlgorithm: () => void
  onUseCustomAlgorithm: () => void
  isTesting: boolean
  testResult: { success: boolean; message: string } | null
  isVisible: boolean
}

export default function CustomAlgorithmPanel({
  onCodeChange,
  onTestAlgorithm,
  onUseCustomAlgorithm,
  isTesting,
  testResult,
  isVisible
}: CustomAlgorithmPanelProps) {
  const { t } = useI18n()
  const [code, setCode] = useState(`// Write your sorting algorithm in JavaScript
// Your function should take an array of numbers and return a sorted array
// Example:

function customSort(arr) {
  const steps = []
  const array = [...arr] // Create a copy
  
  // Your sorting logic here
  // Add steps for visualization:
  // steps.push({
  //   array: [...array],
  //   action: 'compare',
  //   indices: [i, j],
  //   description: 'Comparing elements'
  // })
  
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      steps.push({
        array: [...array],
        action: 'compare',
        indices: [j, j + 1],
        description: \`Comparing \${array[j]} and \${array[j + 1]}\`
      })
      
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]]
        steps.push({
          array: [...array],
          action: 'swap',
          indices: [j, j + 1],
          description: \`Swapping \${array[j + 1]} and \${array[j]}\`
        })
      }
    }
  }
  
  return steps
}`)

  const handleCodeChange = (newCode: string) => {
    setCode(newCode)
    onCodeChange(newCode)
  }

  if (!isVisible) return null

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg space-y-4">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        {t.customAlgorithm?.title || 'Custom Algorithm'}
      </h3>
      
      <div className="text-sm text-gray-600 dark:text-gray-400">
        {t.customAlgorithm?.description || 'Write your own sorting algorithm in JavaScript'}
      </div>

      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => handleCodeChange(e.target.value)}
          className="w-full h-96 p-3 font-mono text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={t.customAlgorithm?.placeholder || 'Write your JavaScript code here...'}
          spellCheck={false}
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={onTestAlgorithm}
          disabled={isTesting}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
        >
          {isTesting ? (t.customAlgorithm?.testing || 'Testing...') : (t.customAlgorithm?.test || 'Test Algorithm')}
        </button>
        
        {testResult?.success && (
          <button
            onClick={onUseCustomAlgorithm}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors"
          >
            {t.customAlgorithm?.visualize || 'Visualize Algorithm'}
          </button>
        )}
      </div>

      {testResult && (
        <div className={`p-3 rounded-md text-sm ${
          testResult.success 
            ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
            : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
        }`}>
          {testResult.message}
        </div>
      )}

      <div className="text-xs text-gray-500 dark:text-gray-400">
        <p className="font-semibold mb-1">{t.customAlgorithm?.instructions || 'Instructions:'}</p>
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
