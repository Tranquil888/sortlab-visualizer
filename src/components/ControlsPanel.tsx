import { MIN_ARRAY_SIZE, MAX_ARRAY_SIZE, MIN_SPEED, MAX_SPEED } from '@/config/defaults'
import type { AlgorithmId } from '@/algorithms/types'
import type { ArrayType } from '@/utils/arrayGeneration'
import type { SoundConfig } from '@/utils/audioManager'
import { useI18n } from '../i18n'

interface ControlsPanelProps {
  algorithm: AlgorithmId
  arraySize: number
  arrayType: ArrayType
  speed: number
  isPlaying: boolean
  showBarValues: boolean
  soundConfig: SoundConfig
  onAlgorithmChange: (algorithm: AlgorithmId) => void
  onArraySizeChange: (size: number) => void
  onArrayTypeChange: (type: ArrayType) => void
  onSpeedChange: (speed: number) => void
  onGenerateArray: () => void
  onStartPause: () => void
  onStep: () => void
  onJumpToStart: () => void
  onShowBarValuesChange: () => void
  onSoundConfigChange: (config: Partial<SoundConfig>) => void
  algorithmOptions: { id: AlgorithmId; name: string }[]
  onToggleCustomAlgorithm: () => void
  showCustomAlgorithm: boolean
  onToggleAdvancedSettings: () => void
  showAdvancedSettings: boolean
  hasConfigurableOptions: boolean
  // Custom array props
  showCustomArray: boolean
  customArrayInput: string
  customArrayError: string
  onToggleCustomArray: () => void
  onCustomArrayInputChange: (input: string) => void
  onApplyCustomArray: () => void
  onClearCustomArrayError: () => void
}

export default function ControlsPanel({
  algorithm,
  arraySize,
  arrayType,
  speed,
  isPlaying,
  showBarValues,
  soundConfig,
  onAlgorithmChange,
  onArraySizeChange,
  onArrayTypeChange,
  onSpeedChange,
  onGenerateArray,
  onStartPause,
  onStep,
  onJumpToStart,
  onShowBarValuesChange,
  onSoundConfigChange,
  algorithmOptions,
  onToggleCustomAlgorithm,
  showCustomAlgorithm,
  onToggleAdvancedSettings,
  showAdvancedSettings,
  hasConfigurableOptions,
  // Custom array props
  showCustomArray,
  customArrayInput,
  customArrayError,
  onToggleCustomArray,
  onCustomArrayInputChange,
  onApplyCustomArray,
  onClearCustomArrayError,
}: ControlsPanelProps) {
  const { t } = useI18n()

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{t.controls.title}</h2>

      {/* Algorithm Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.controls.algorithm}
        </label>
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as AlgorithmId)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          disabled={isPlaying}
        >
          {algorithmOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {t.algorithms[opt.id]?.name || opt.name}
            </option>
          ))}
        </select>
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
          disabled={isPlaying}
        />
      </div>

      {/* Array Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.controls.arrayDistribution}
        </label>
        <div className="space-y-2">
          {(['random', 'nearlySorted', 'reversed', 'fewUnique', 'custom'] as ArrayType[]).map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="arrayType"
                value={type}
                checked={arrayType === type}
                onChange={() => onArrayTypeChange(type)}
                className="mr-2"
                disabled={isPlaying}
              />
              <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">
                {type === 'nearlySorted' ? t.controls.distributionTypes.nearlySorted : 
                 type === 'fewUnique' ? t.controls.distributionTypes.fewUnique : 
                 type === 'reversed' ? t.controls.distributionTypes.reversed : 
                 type === 'custom' ? t.controls.customArray.title :
                 t.controls.distributionTypes.random}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Custom Array Button */}
      <div>
        <button
          onClick={onToggleCustomArray}
          disabled={isPlaying}
          className={`w-full px-4 py-2 rounded-md transition-colors ${
            showCustomArray
              ? 'bg-orange-500 hover:bg-orange-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
          } disabled:bg-gray-400 disabled:cursor-not-allowed`}
        >
          {showCustomArray ? t.controls.customArray.hideButton : t.controls.customArray.showButton}
        </button>
      </div>

      {/* Custom Array Input */}
      {(showCustomArray || customArrayError) && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t.controls.customArray.inputLabel}
            </label>
            <textarea
              value={customArrayInput}
              onChange={(e) => {
                onCustomArrayInputChange(e.target.value)
                if (customArrayError) {
                  onClearCustomArrayError()
                }
              }}
              placeholder={t.controls.customArray.inputPlaceholder}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 resize-none h-24 text-sm"
              disabled={isPlaying}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {t.controls.customArray.inputInstructions}
            </p>
          </div>

          {customArrayError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md p-3">
              <p className="text-sm text-red-600 dark:text-red-400">{customArrayError}</p>
            </div>
          )}

          <button
            onClick={onApplyCustomArray}
            disabled={isPlaying || !customArrayInput.trim()}
            className="w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
          >
            {t.controls.customArray.applyButton}
          </button>
        </div>
      )}

      {/* Speed */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.controls.speed}: {speed}{t.controls.speedUnit}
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

      {/* Sound Controls */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">{t.sound.title}</h3>
        
        {/* Sound Toggle */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={soundConfig.enabled}
              onChange={(e) => onSoundConfigChange({ enabled: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {t.sound.enableSound}
              <span className="ml-1 text-xs text-blue-500 dark:text-blue-400 font-medium">{t.sound.beta}</span>
            </span>
          </label>
        </div>

        {/* Volume Control */}
        {soundConfig.enabled && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t.sound.volume}: {Math.round(soundConfig.volume * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={soundConfig.volume * 100}
              onChange={(e) => onSoundConfigChange({ volume: parseInt(e.target.value) / 100 })}
              className="w-full"
            />
          </div>
        )}
      </div>

      {/* Show Bar Values Toggle */}
      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={showBarValues}
            onChange={onShowBarValuesChange}
            className="mr-2"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">{t.controls.showBarValues}</span>
        </label>
      </div>

      {/* Custom Algorithm Toggle */}
      <div>
        <button
          onClick={onToggleCustomAlgorithm}
          disabled={isPlaying}
          className={`w-full px-4 py-2 rounded-md transition-colors ${
            showCustomAlgorithm
              ? 'bg-purple-500 hover:bg-purple-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
          } disabled:bg-gray-400 disabled:cursor-not-allowed`}
        >
          {showCustomAlgorithm ? (t.customAlgorithm?.title || 'Custom Algorithm') : (t.customAlgorithm?.title || 'Custom Algorithm')}
        </button>
      </div>

      {/* Advanced Settings Toggle */}
      {hasConfigurableOptions && (
        <div>
          <button
            onClick={onToggleAdvancedSettings}
            disabled={isPlaying}
            className={`w-full px-4 py-2 rounded-md transition-colors ${
              showAdvancedSettings
                ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                : 'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
            } disabled:bg-gray-400 disabled:cursor-not-allowed`}
          >
            {showAdvancedSettings ? `${t.advancedSettings.hide} ${t.advancedSettings.title}` : `${t.advancedSettings.show} ${t.advancedSettings.title}`}
          </button>
        </div>
      )}

      {/* Control Buttons */}
      <div className="space-y-2">
        <button
          onClick={onGenerateArray}
          disabled={isPlaying}
          className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
        >
          {t.controls.generateArray}
        </button>
        <button
          onClick={onStartPause}
          className="w-full px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors"
        >
          {isPlaying ? t.controls.pause : t.controls.start}
        </button>
        <button
          onClick={onStep}
          disabled={isPlaying}
          className="w-full px-4 py-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
        >
          {t.controls.step}
        </button>
        <button
          onClick={onJumpToStart}
          disabled={isPlaying}
          className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors"
        >
          {t.controls.reset}
        </button>
      </div>
    </div>
  )
}

