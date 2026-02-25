import type { SearchStep } from '@/algorithms/types'
import { useI18n } from '../i18n'

interface SearchingVisualizationCanvasProps {
  array: number[]
  currentStep?: SearchStep
  showBarValues: boolean
  target: number
}

export default function SearchingVisualizationCanvas({ 
  array, 
  currentStep, 
  target 
}: SearchingVisualizationCanvasProps) {
  const { t } = useI18n()
  
  const getBarState = (index: number) => {
    if (!currentStep) {
      return {
        isComparing: false,
        isFound: false,
        isNotFound: false,
        isPartition: false,
        isJump: false,
        isInRange: false,
      }
    }

    const { action, indices, metadata } = currentStep
    const isInIndices = indices.includes(index)

    // Check if index is in search range
    const isInRange = metadata?.searchRange && 
      index >= metadata.searchRange.start && 
      index <= metadata.searchRange.end

    return {
      isComparing: action === 'compare' && isInIndices,
      isFound: action === 'found' && isInIndices,
      isNotFound: action === 'not-found',
      isPartition: action === 'partition' && (isInIndices || isInRange),
      isJump: action === 'jump' && isInIndices,
      isInRange,
    }
  }

  const getTranslatedDescription = (step: SearchStep) => {
    // Try to translate the action, fallback to original description
    if (step.description) {
      // Handle starting search messages
      if (step.description.includes('Starting') && step.description.includes('search for')) {
        const match = step.description.match(/Starting (\w+) search for (\d+)/)
        if (match) {
          const algorithm = match[1]
          const target = match[2]
          return t.searching.startingSearch.replace('{algorithm}', algorithm).replace('{target}', target)
        }
      }
      return step.description
    }
    
    switch (step.action) {
      case 'compare':
        return t.visualization?.actions?.compare || 'Comparing'
      case 'found':
        return t.visualization?.actions?.found || 'Found!'
      case 'not-found':
        return t.visualization?.actions?.notFound || 'Not found'
      case 'partition':
        return t.visualization?.actions?.partition || 'Partitioning'
      case 'jump':
        return t.visualization?.actions?.jump || 'Jumping'
      default:
        return ''
    }
  }

  const getBoxColor = (index: number) => {
    const state = getBarState(index)
    
    if (state.isFound) {
      return 'bg-green-500 dark:bg-green-400 border-green-600 dark:border-green-500'
    }
    if (state.isComparing) {
      return 'bg-yellow-500 dark:bg-yellow-400 border-yellow-600 dark:border-yellow-500'
    }
    if (state.isJump) {
      return 'bg-purple-500 dark:bg-purple-400 border-purple-600 dark:border-purple-500'
    }
    if (state.isPartition || state.isInRange) {
      return 'bg-blue-300 dark:bg-blue-600 border-blue-400 dark:border-blue-500'
    }
    if (state.isNotFound) {
      return 'bg-red-500 dark:bg-red-400 border-red-600 dark:border-red-500'
    }
    return 'bg-gray-500 dark:bg-gray-400 border-gray-600 dark:border-gray-500'
  }

  // Calculate grid layout
  const BOX_SIZE = 60

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        {t.visualization?.title || 'Visualization'}
      </h2>
      
      {/* Step Description */}
      {currentStep && (
        <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {getTranslatedDescription(currentStep)}
          </p>
          {currentStep.metadata?.comparisons !== undefined && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {t.searching.comparisons}: {currentStep.metadata.comparisons}
            </p>
          )}
        </div>
      )}

      {/* Visualization Container */}
      <div className="relative overflow-x-auto">
        <div className="flex flex-wrap gap-2 justify-center">
          {array.map((value, index) => {
            const boxColor = getBoxColor(index)
            
            return (
              <div
                key={index}
                className="flex flex-col items-center"
                style={{ 
                  width: `${BOX_SIZE}px`,
                  height: `${BOX_SIZE + 30}px`, // Extra space for index
                }}
              >
                {/* Box with number inside */}
                <div
                  className={`w-full h-full border-2 rounded flex items-center justify-center font-bold text-white transition-all duration-300 ${boxColor}`}
                  style={{ 
                    height: `${BOX_SIZE}px`,
                    fontSize: '18px'
                  }}
                >
                  {value}
                </div>
                
                {/* Index Label */}
                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1 font-mono">
                  [{index}]
                </div>
                
                {/* Target Indicator */}
                {value === target && (
                  <div className="absolute -top-6 text-xs font-bold text-red-600 dark:text-red-400">
                    TARGET
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-500 dark:bg-gray-400 border-2 border-gray-600 dark:border-gray-500 rounded"></div>
          <span className="text-gray-700 dark:text-gray-300">{t.visualization?.actions?.default || 'Default'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 dark:bg-yellow-400 border-2 border-yellow-600 dark:border-yellow-500 rounded"></div>
          <span className="text-gray-700 dark:text-gray-300">{t.visualization?.actions?.compare || 'Comparing'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 dark:bg-green-400 border-2 border-green-600 dark:border-green-500 rounded"></div>
          <span className="text-gray-700 dark:text-gray-300">{t.visualization?.actions?.found || 'Found'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 dark:bg-purple-400 border-2 border-purple-600 dark:border-purple-500 rounded"></div>
          <span className="text-gray-700 dark:text-gray-300">{t.visualization?.actions?.jump || 'Jump'}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-300 dark:bg-blue-600 border-2 border-blue-400 dark:border-blue-500 rounded"></div>
          <span className="text-gray-700 dark:text-gray-300">{t.visualization?.actions?.searchRange || 'Search Range'}</span>
        </div>
      </div>
    </div>
  )
}
