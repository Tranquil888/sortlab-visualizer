import type { AlgorithmMetadata } from '@/algorithms/types'
import { useI18n } from '../i18n'

interface AlgorithmInfoPanelProps {
  algorithm: AlgorithmMetadata
  comparisons: number
  swaps: number
  isCustomAlgorithm?: boolean
  hasValidCustomCode?: boolean
}

export default function AlgorithmInfoPanel({
  algorithm,
  comparisons,
  swaps,
  isCustomAlgorithm = false,
  hasValidCustomCode = false
}: AlgorithmInfoPanelProps) {
  const { t } = useI18n()

  // Show message when custom algorithm is selected but no valid code exists
  if (isCustomAlgorithm && !hasValidCustomCode) {
    return (
      <div className="ui-panel">
        <div className="text-center py-6">
          <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            {t.customAlgorithm?.noValidCode || 'No Valid Custom Algorithm'}
          </h3>
          <p className="text-neutral-700 dark:text-neutral-400 mb-4">
            {t.customAlgorithm?.writeAndTest || 'Write and test your custom algorithm in the Custom Algorithm panel to visualize it.'}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-500">
            {t.customAlgorithm?.clickToggle || 'Click the "Custom Algorithm" button in the controls panel to get started.'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="ui-panel">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Algorithm Name and Description */}
        <div className="md:col-span-2">
          <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {t.algorithms[algorithm.id]?.name || algorithm.name}
          </h2>
          <p className="text-neutral-700 dark:text-neutral-400 text-sm">
            {t.algorithms[algorithm.id]?.description || algorithm.description}
          </p>
        </div>

        {/* Complexity */}
        <div>
          <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {t.algorithmInfo.timeComplexity}
          </h3>
          <div className="space-y-1 text-sm text-neutral-800 dark:text-neutral-300">
            <div className="flex justify-between">
              <span>{t.algorithmInfo.complexityLabels.best}:</span>
              <span className="font-mono font-semibold">{algorithm.timeComplexity.best}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.algorithmInfo.complexityLabels.average}:</span>
              <span className="font-mono font-semibold">{algorithm.timeComplexity.average}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.algorithmInfo.complexityLabels.worst}:</span>
              <span className="font-mono font-semibold">{algorithm.timeComplexity.worst}</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-neutral-500 dark:border-neutral-600">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-800 dark:text-neutral-300">{t.algorithmInfo.space}:</span>
              <span className="font-mono font-semibold text-neutral-900 dark:text-neutral-200">
                {algorithm.spaceComplexity}
              </span>
            </div>
          </div>
        </div>

        {/* Live Stats */}
        <div>
          <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            {t.algorithmInfo.liveStatistics}
          </h3>
          <div className="space-y-2 text-sm text-neutral-800 dark:text-neutral-300">
            <div className="flex justify-between">
              <span>{t.algorithmInfo.comparisons}:</span>
              <span className="font-mono font-semibold">{comparisons}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.algorithmInfo.swapsMoves}:</span>
              <span className="font-mono font-semibold">{swaps}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pseudocode - Full Width Below */}
      <div className="mt-6 pt-6 border-t border-neutral-500 dark:border-neutral-600">
        <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 mb-2">
          {t.algorithmInfo.pseudocode}
        </h3>
        <pre className="border border-neutral-600 bg-neutral-100 p-3 overflow-x-auto text-xs text-neutral-900 dark:border-neutral-500 dark:bg-neutral-700 dark:text-neutral-200">
          {algorithm.pseudocode}
        </pre>
      </div>
    </div>
  )
}

