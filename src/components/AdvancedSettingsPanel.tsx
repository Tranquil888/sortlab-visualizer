import { useState } from 'react'
import type { AlgorithmId, AlgorithmConfig } from '@/algorithms/types'
import { defaultConfigs } from '@/algorithms/types'
import { useI18n } from '../i18n'
import type { 
  BubbleSortConfig, 
  ShakerSortConfig, 
  SelectionSortConfig, 
  InsertionSortConfig, 
  MergeSortConfig, 
  QuickSortConfig, 
  HeapSortConfig, 
  ShellSortConfig, 
  RadixSortConfig 
} from '@/algorithms/types'

interface AdvancedSettingsPanelProps {
  algorithm: AlgorithmId
  config: AlgorithmConfig
  onConfigChange: (config: AlgorithmConfig) => void
  isVisible: boolean
}

export default function AdvancedSettingsPanel({ 
  algorithm, 
  config, 
  onConfigChange, 
  isVisible 
}: AdvancedSettingsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { t } = useI18n()

  if (!isVisible) return null

  const handleResetToDefaults = () => {
    const defaultConfig = defaultConfigs[algorithm as keyof typeof defaultConfigs]
    if (defaultConfig) {
      onConfigChange(defaultConfig as AlgorithmConfig)
    }
  }

  const renderBubbleShakerSettings = (cfg: BubbleSortConfig | ShakerSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.direction}
        </label>
        <select
          value={cfg.direction}
          onChange={(e) => onConfigChange({ ...cfg, direction: e.target.value as 'ascending' | 'descending' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="ascending">{t.advancedSettings.ascending}</option>
          <option value="descending">{t.advancedSettings.descending}</option>
        </select>
      </div>

      <div>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={cfg.earlyExit}
            onChange={(e) => onConfigChange({ ...cfg, earlyExit: e.target.checked })}
            className="mr-2"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {t.advancedSettings.earlyExit}
          </span>
        </label>
      </div>
    </div>
  )

  const renderSelectionSettings = (cfg: SelectionSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.mode}
        </label>
        <select
          value={cfg.mode}
          onChange={(e) => onConfigChange({ ...cfg, mode: e.target.value as 'min' | 'max' | 'double' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="min">{t.advancedSettings.minSelection}</option>
          <option value="max">{t.advancedSettings.maxSelection}</option>
          <option value="double">{t.advancedSettings.doubleEnded}</option>
        </select>
      </div>
    </div>
  )

  const renderInsertionSettings = (cfg: InsertionSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.searchStrategy}
        </label>
        <select
          value={cfg.search}
          onChange={(e) => onConfigChange({ ...cfg, search: e.target.value as 'linear' | 'binary' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="linear">{t.advancedSettings.linearSearch}</option>
          <option value="binary">{t.advancedSettings.binarySearch}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.writeStrategy}
        </label>
        <select
          value={cfg.writeStrategy}
          onChange={(e) => onConfigChange({ ...cfg, writeStrategy: e.target.value as 'swap' | 'shift' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="swap">{t.advancedSettings.swap}</option>
          <option value="shift">{t.advancedSettings.shift}</option>
        </select>
      </div>
    </div>
  )

  const renderMergeSettings = (cfg: MergeSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.executionMode}
        </label>
        <select
          value={cfg.execution}
          onChange={(e) => onConfigChange({ ...cfg, execution: e.target.value as 'recursive' | 'iterative' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="recursive">{t.advancedSettings.recursive}</option>
          <option value="iterative">{t.advancedSettings.iterative}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.insertionSortThreshold}: {cfg.threshold}
        </label>
        <input
          type="range"
          min="0"
          max="50"
          value={cfg.threshold}
          onChange={(e) => onConfigChange({ ...cfg, threshold: parseInt(e.target.value) })}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>0 (always)</span>
          <span>25</span>
          <span>50 (never)</span>
        </div>
      </div>
    </div>
  )

  const renderQuickSettings = (cfg: QuickSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.pivotStrategy}
        </label>
        <select
          value={cfg.pivotStrategy}
          onChange={(e) => onConfigChange({ ...cfg, pivotStrategy: e.target.value as 'first' | 'last' | 'random' | 'median3' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="first">{t.advancedSettings.firstElement}</option>
          <option value="last" disabled={cfg.partitionScheme === 'hoare'}>{t.advancedSettings.lastElement} {cfg.partitionScheme === 'hoare' && '(incompatible with Hoare)'}</option>
          <option value="random">{t.advancedSettings.randomElement}</option>
          <option value="median3">{t.advancedSettings.medianOfThree}</option>
        </select>
        {cfg.partitionScheme === 'hoare' && cfg.pivotStrategy === 'last' && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">
            {t.advancedSettings.incompatibleWarning}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.partitionScheme}
        </label>
        <select
          value={cfg.partitionScheme}
          onChange={(e) => {
            const newPartitionScheme = e.target.value as 'lomuto' | 'hoare'
            // If switching to Hoare and current pivot is 'last', change it to 'first'
            const newPivotStrategy = newPartitionScheme === 'hoare' && cfg.pivotStrategy === 'last' ? 'first' : cfg.pivotStrategy
            onConfigChange({ ...cfg, partitionScheme: newPartitionScheme, pivotStrategy: newPivotStrategy })
          }}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="lomuto">{t.advancedSettings.lomuto}</option>
          <option value="hoare">{t.advancedSettings.hoare}</option>
        </select>
      </div>
    </div>
  )

  const renderHeapSettings = (cfg: HeapSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.heapType}
        </label>
        <select
          value={cfg.type}
          onChange={(e) => onConfigChange({ ...cfg, type: e.target.value as 'max' | 'min' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="max">{t.advancedSettings.maxHeap}</option>
          <option value="min">{t.advancedSettings.minHeap}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.heapifyMethod}
        </label>
        <select
          value={cfg.heapifyMethod}
          onChange={(e) => onConfigChange({ ...cfg, heapifyMethod: e.target.value as 'floyd' | 'siftUp' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="floyd">{t.advancedSettings.floyd}</option>
          <option value="siftUp">{t.advancedSettings.siftUp}</option>
        </select>
      </div>
    </div>
  )

  const renderShellSettings = (cfg: ShellSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.gapSequence}
        </label>
        <select
          value={cfg.gapSequence}
          onChange={(e) => onConfigChange({ ...cfg, gapSequence: e.target.value as 'shell' | 'knuth' | 'ciura' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="shell">{t.advancedSettings.shell}</option>
          <option value="knuth">{t.advancedSettings.knuth}</option>
          <option value="ciura">{t.advancedSettings.ciura}</option>
        </select>
      </div>
    </div>
  )

  const renderRadixSettings = (cfg: RadixSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.base}
        </label>
        <select
          value={cfg.base}
          onChange={(e) => onConfigChange({ ...cfg, base: parseInt(e.target.value) as 2 | 4 | 10 })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="2">{t.advancedSettings.binary}</option>
          <option value="4">{t.advancedSettings.quaternary}</option>
          <option value="10">{t.advancedSettings.decimal}</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.advancedSettings.direction}
        </label>
        <select
          value={cfg.direction}
          onChange={(e) => onConfigChange({ ...cfg, direction: e.target.value as 'LSD' | 'MSD' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="LSD">{t.advancedSettings.lsd}</option>
          <option value="MSD">{t.advancedSettings.msd}</option>
        </select>
      </div>
    </div>
  )

  const renderSettings = () => {
    switch (algorithm) {
      case 'bubble':
        return renderBubbleShakerSettings(config as BubbleSortConfig)
      case 'shaker':
        return renderBubbleShakerSettings(config as ShakerSortConfig)
      case 'selection':
        return renderSelectionSettings(config as SelectionSortConfig)
      case 'insertion':
        return renderInsertionSettings(config as InsertionSortConfig)
      case 'merge':
        return renderMergeSettings(config as MergeSortConfig)
      case 'quick':
        return renderQuickSettings(config as QuickSortConfig)
      case 'heap':
        return renderHeapSettings(config as HeapSortConfig)
      case 'shell':
        return renderShellSettings(config as ShellSortConfig)
      case 'radix':
        return renderRadixSettings(config as RadixSortConfig)
      default:
        return null
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          {t.advancedSettings.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={handleResetToDefaults}
            className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md transition-colors"
          >
            {t.advancedSettings.resetToDefaults}
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
          >
            {isExpanded ? t.advancedSettings.collapse : t.advancedSettings.expand}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
          {renderSettings()}
        </div>
      )}
    </div>
  )
}
