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
    <div className="ui-panel space-y-4">
      <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">{t.controls.title}</h2>

      {/* Algorithm Selection */}
      <div>
        <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
          {t.controls.algorithm}
        </label>
        <select
          value={algorithm}
          onChange={(e) => onAlgorithmChange(e.target.value as AlgorithmId)}
          className="ui-select"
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
        <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
          {t.controls.arraySize}: {arraySize}
        </label>
        <input
          type="range"
          min={MIN_ARRAY_SIZE}
          max={MAX_ARRAY_SIZE}
          value={arraySize}
          onChange={(e) => onArraySizeChange(parseInt(e.target.value))}
          className="ui-range"
          disabled={isPlaying}
        />
      </div>

      {/* Array Type */}
      <div>
        <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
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
              <span className="text-sm text-neutral-800 dark:text-neutral-300 capitalize">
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
          className={`w-full ${showCustomArray ? 'ui-btn-active' : 'ui-btn'} disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {showCustomArray ? t.controls.customArray.hideButton : t.controls.customArray.showButton}
        </button>
      </div>

      {/* Custom Array Input */}
      {(showCustomArray || customArrayError) && (
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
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
              className="ui-textarea resize-none h-24 text-sm"
              disabled={isPlaying}
            />
            <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
              {t.controls.customArray.inputInstructions}
            </p>
          </div>

          {customArrayError && (
            <div className="ui-message-error">
              <p>{customArrayError}</p>
            </div>
          )}

          <button
            onClick={onApplyCustomArray}
            disabled={isPlaying || !customArrayInput.trim()}
            className="w-full ui-btn disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.controls.customArray.applyButton}
          </button>
        </div>
      )}

      {/* Speed */}
      <div>
        <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
          {t.controls.speed}: {speed}{t.controls.speedUnit}
        </label>
        <input
          type="range"
          min={MIN_SPEED}
          max={MAX_SPEED}
          value={speed}
          onChange={(e) => onSpeedChange(parseInt(e.target.value))}
          className="ui-range"
        />
      </div>

      {/* Sound Controls */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{t.sound.title}</h3>
        
        {/* Sound Toggle */}
        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={soundConfig.enabled}
              onChange={(e) => onSoundConfigChange({ enabled: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm text-neutral-800 dark:text-neutral-300">
              {t.sound.enableSound}
              <span className="ml-1 text-xs text-neutral-600 dark:text-neutral-400">{t.sound.beta}</span>
            </span>
          </label>
        </div>

        {/* Volume Control */}
        {soundConfig.enabled && (
          <div>
            <label className="block text-sm text-neutral-800 dark:text-neutral-300 mb-1">
              {t.sound.volume}: {Math.round(soundConfig.volume * 100)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={soundConfig.volume * 100}
              onChange={(e) => onSoundConfigChange({ volume: parseInt(e.target.value) / 100 })}
              className="ui-range"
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
          <span className="text-sm text-neutral-800 dark:text-neutral-300">{t.controls.showBarValues}</span>
        </label>
      </div>

      {/* Custom Algorithm Toggle */}
      <div>
        <button
          onClick={onToggleCustomAlgorithm}
          disabled={isPlaying}
          className={`w-full ${showCustomAlgorithm ? 'ui-btn-active' : 'ui-btn'} disabled:cursor-not-allowed disabled:opacity-50`}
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
            className={`w-full ${showAdvancedSettings ? 'ui-btn-active' : 'ui-btn'} disabled:cursor-not-allowed disabled:opacity-50`}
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
          className="w-full ui-btn disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.controls.generateArray}
        </button>
        <button
          onClick={onStartPause}
          className="w-full ui-btn"
        >
          {isPlaying ? t.controls.pause : t.controls.start}
        </button>
        <button
          onClick={onStep}
          disabled={isPlaying}
          className="w-full ui-btn disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.controls.step}
        </button>
        <button
          onClick={onJumpToStart}
          disabled={isPlaying}
          className="w-full ui-btn disabled:cursor-not-allowed disabled:opacity-50"
        >
          {t.controls.reset}
        </button>
      </div>
    </div>
  )
}

