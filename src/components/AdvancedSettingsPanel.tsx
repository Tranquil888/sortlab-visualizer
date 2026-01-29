import { useState } from 'react'
import type { AlgorithmId, AlgorithmConfig } from '@/algorithms/types'
import { defaultConfigs } from '@/algorithms/types'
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
          Direction
        </label>
        <select
          value={cfg.direction}
          onChange={(e) => onConfigChange({ ...cfg, direction: e.target.value as 'ascending' | 'descending' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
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
            Early Exit (stop if no swaps in pass)
          </span>
        </label>
      </div>
    </div>
  )

  const renderSelectionSettings = (cfg: SelectionSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Mode
        </label>
        <select
          value={cfg.mode}
          onChange={(e) => onConfigChange({ ...cfg, mode: e.target.value as 'min' | 'max' | 'double' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="min">Min Selection (standard)</option>
          <option value="max">Max Selection (reverse)</option>
          <option value="double">Double-ended (min & max)</option>
        </select>
      </div>
    </div>
  )

  const renderInsertionSettings = (cfg: InsertionSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Search Strategy
        </label>
        <select
          value={cfg.search}
          onChange={(e) => onConfigChange({ ...cfg, search: e.target.value as 'linear' | 'binary' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="linear">Linear Search</option>
          <option value="binary">Binary Search</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Write Strategy
        </label>
        <select
          value={cfg.writeStrategy}
          onChange={(e) => onConfigChange({ ...cfg, writeStrategy: e.target.value as 'swap' | 'shift' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="swap">Swap (standard visualization)</option>
          <option value="shift">Shift (fewer writes)</option>
        </select>
      </div>
    </div>
  )

  const renderMergeSettings = (cfg: MergeSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Execution Mode
        </label>
        <select
          value={cfg.execution}
          onChange={(e) => onConfigChange({ ...cfg, execution: e.target.value as 'recursive' | 'iterative' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="recursive">Recursive (top-down)</option>
          <option value="iterative">Iterative (bottom-up)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Insertion Sort Threshold: {cfg.threshold}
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
          Pivot Strategy
        </label>
        <select
          value={cfg.pivotStrategy}
          onChange={(e) => onConfigChange({ ...cfg, pivotStrategy: e.target.value as 'first' | 'last' | 'random' | 'median3' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="first">First Element</option>
          <option value="last" disabled={cfg.partitionScheme === 'hoare'}>Last Element {cfg.partitionScheme === 'hoare' && '(incompatible with Hoare)'}</option>
          <option value="random">Random Element</option>
          <option value="median3">Median of Three</option>
        </select>
        {cfg.partitionScheme === 'hoare' && cfg.pivotStrategy === 'last' && (
          <p className="mt-2 text-sm text-red-600 dark:text-red-400">
            ⚠️ Last Element pivot is not compatible with Hoare partition scheme. Please select a different pivot strategy.
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Partition Scheme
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
          <option value="lomuto">Lomuto (single-pointer)</option>
          <option value="hoare">Hoare (two-pointer)</option>
        </select>
      </div>
    </div>
  )

  const renderHeapSettings = (cfg: HeapSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Heap Type
        </label>
        <select
          value={cfg.type}
          onChange={(e) => onConfigChange({ ...cfg, type: e.target.value as 'max' | 'min' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="max">Max Heap (ascending sort)</option>
          <option value="min">Min Heap (descending sort)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Heapify Method
        </label>
        <select
          value={cfg.heapifyMethod}
          onChange={(e) => onConfigChange({ ...cfg, heapifyMethod: e.target.value as 'floyd' | 'siftUp' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="floyd">Floyd (bottom-up, O(n))</option>
          <option value="siftUp">Sift-up (top-down, O(n log n))</option>
        </select>
      </div>
    </div>
  )

  const renderShellSettings = (cfg: ShellSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Gap Sequence
        </label>
        <select
          value={cfg.gapSequence}
          onChange={(e) => onConfigChange({ ...cfg, gapSequence: e.target.value as 'shell' | 'knuth' | 'ciura' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="shell">Shell (n/2, n/4, ...)</option>
          <option value="knuth">Knuth (3^k - 1)/2</option>
          <option value="ciura">Ciura (empirically optimal)</option>
        </select>
      </div>
    </div>
  )

  const renderRadixSettings = (cfg: RadixSortConfig) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Base
        </label>
        <select
          value={cfg.base}
          onChange={(e) => onConfigChange({ ...cfg, base: parseInt(e.target.value) as 2 | 4 | 10 })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="2">Binary (base 2)</option>
          <option value="4">Quaternary (base 4)</option>
          <option value="10">Decimal (base 10)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Direction
        </label>
        <select
          value={cfg.direction}
          onChange={(e) => onConfigChange({ ...cfg, direction: e.target.value as 'LSD' | 'MSD' })}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200"
        >
          <option value="LSD">LSD (Least Significant Digit)</option>
          <option value="MSD">MSD (Most Significant Digit)</option>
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
          Advanced Settings
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={handleResetToDefaults}
            className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md transition-colors"
          >
            Reset to Defaults
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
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
