import { MIN_ARRAY_SIZE, MAX_ARRAY_SIZE, MIN_SPEED, MAX_SPEED } from '@/config/defaults'
import type { SearchAlgorithmId } from '@/algorithms/types'
import type { ArrayType } from '@/utils/arrayGeneration'
import { useI18n } from '../i18n'

interface SearchingControlsPanelProps {
  algorithm: SearchAlgorithmId
  arraySize: number
  arrayType: ArrayType
  target: number
  speed: number
  onAlgorithmChange: (algorithm: SearchAlgorithmId) => void
  onArraySizeChange: (size: number) => void
  onArrayTypeChange: (type: ArrayType) => void
  onTargetChange: (target: number) => void
  onSpeedChange: (speed: number) => void
  onGenerateArray: () => void
  onJumpToStart: () => void
  algorithmOptions: { id: SearchAlgorithmId; name: string }[]
  // Custom array props
  showCustomArray: boolean
  customArrayInput: string
  customArrayError: string
  onToggleCustomArray: () => void
  onCustomArrayInputChange: (input: string) => void
  onApplyCustomArray: () => void
  // Algorithm metadata
  requiresSortedArray: boolean
}

export default function SearchingControlsPanel({
  algorithm,
  arraySize,
  arrayType,
  target,
  speed,
  onAlgorithmChange,
  onArraySizeChange,
  onArrayTypeChange,
  onTargetChange,
  onSpeedChange,
  onGenerateArray,
  onJumpToStart,
  algorithmOptions,
  // Custom array props
  showCustomArray,
  customArrayInput,
  customArrayError,
  onToggleCustomArray,
  onCustomArrayInputChange,
  onApplyCustomArray,
  // Algorithm metadata
  requiresSortedArray,
}: SearchingControlsPanelProps) {
  const { t } = useI18n()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {t.controls.title}
      </h2>
      
      <div className="space-y-4">
        {/* Algorithm Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t.controls.algorithm}
          </label>
          <select
            value={algorithm}
            onChange={(e) => onAlgorithmChange(e.target.value as SearchAlgorithmId)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
          >
            {algorithmOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        {/* Target Value */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t.searching.searchTarget}
          </label>
          <input
            type="number"
            value={target === 0 ? '' : target}
            onChange={(e) => {
              const value = e.target.value
              if (value === '') {
                onTargetChange(0)  // Allow clearing by setting to 0
              } else {
                const parsed = parseInt(value)
                if (!isNaN(parsed)) {
                  onTargetChange(parsed)  // Handle valid numbers
                }
                // If NaN, do nothing (keep previous valid value)
              }
            }}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
            min="1"
            max="500"
          />
        </div>

        {/* Array Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t.controls.arraySize}: {arraySize}
          </label>
          <input
            type="range"
            min={MIN_ARRAY_SIZE}
            max={MAX_ARRAY_SIZE}
            value={arraySize}
            onChange={(e) => onArraySizeChange(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Array Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t.controls.arrayDistribution}
            {requiresSortedArray && (
              <span className="ml-2 text-xs text-yellow-600 dark:text-yellow-400">
                (Sorted required for this algorithm)
              </span>
            )}
          </label>
          <select
            value={arrayType}
            onChange={(e) => onArrayTypeChange(e.target.value as ArrayType)}
            disabled={requiresSortedArray}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100 ${
              requiresSortedArray 
                ? 'border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 cursor-not-allowed opacity-60' 
                : 'border-gray-300 dark:border-gray-600 hover:border-blue-500'
            }`}
          >
            <option value="random">{t.controls.distributionTypes.random}</option>
            <option value="sorted">{t.controls.distributionTypes.sorted}</option>
            <option value="nearlySorted">{t.controls.distributionTypes.nearlySorted}</option>
            <option value="reversed">{t.controls.distributionTypes.reversed}</option>
            <option value="custom">{t.controls.distributionTypes.custom}</option>
          </select>
        </div>

        {/* Speed */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            {t.controls.speed}: {speed}ms
          </label>
          <input
            type="range"
            min={MIN_SPEED}
            max={MAX_SPEED}
            value={speed}
            onChange={(e) => onSpeedChange(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={onGenerateArray}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            {t.controls.generateArray}
          </button>
          
          <button
            onClick={onJumpToStart}
            className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            {t.controls.reset}
          </button>
        </div>

        {/* Custom Array Section */}
        <div>
          <button
            onClick={onToggleCustomArray}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors mb-2"
          >
            {showCustomArray ? t.controls.customArray.hideButton : t.controls.customArray.showButton}
          </button>
          
          {showCustomArray && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.controls.customArray.inputLabel}
              </label>
              <textarea
                value={customArrayInput}
                onChange={(e) => onCustomArrayInputChange(e.target.value)}
                placeholder={t.controls.customArray.inputPlaceholder}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-gray-100"
                rows={3}
              />
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {t.controls.customArray.inputInstructions}
              </p>
              
              {customArrayError && (
                <div className="text-red-600 dark:text-red-400 text-sm">
                  {customArrayError}
                </div>
              )}
              
              <button
                onClick={onApplyCustomArray}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                {t.controls.customArray.applyButton}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
