import type { SortStep, SelectionSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Selection Sort: Finds the minimum element and places it at the beginning.
 * Repeats for the remaining unsorted portion.
 */
export function selectionSort(array: number[], config?: SelectionSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { mode: 'min' }
  const { mode } = cfg

  if (mode === 'double') {
    // Double-ended selection sort
    let left = 0
    let right = arr.length - 1

    while (left < right) {
      // Find both min and max in the remaining array
      let minIndex = left
      let maxIndex = left

      for (let j = left; j <= right; j++) {
        // Compare with current minimum
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [minIndex, j],
          description: `Comparing ${arr[minIndex]} and ${arr[j]} to find minimum`,
        })

        if (arr[j] < arr[minIndex]) {
          minIndex = j
        }

        // Compare with current maximum
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [maxIndex, j],
          description: `Comparing ${arr[maxIndex]} and ${arr[j]} to find maximum`,
        })

        if (arr[j] > arr[maxIndex]) {
          maxIndex = j
        }
      }

      // Swap minimum to the beginning
      if (minIndex !== left) {
        ;[arr[left], arr[minIndex]] = [arr[minIndex], arr[left]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [left, minIndex],
          description: `Swapping minimum ${arr[left]} to position ${left}`,
        })
      }

      // If maxIndex was at left position, it's now at minIndex
      if (maxIndex === left) {
        maxIndex = minIndex
      }

      // Swap maximum to the end
      if (maxIndex !== right) {
        ;[arr[right], arr[maxIndex]] = [arr[maxIndex], arr[right]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [right, maxIndex],
          description: `Swapping maximum ${arr[right]} to position ${right}`,
        })
      }

      left++
      right--
    }
  } else {
    // Standard selection sort (min or max mode)
    const isMinMode = mode === 'min'
    
    for (let i = 0; i < arr.length - 1; i++) {
      let targetIndex = i

      // Find minimum or maximum element in remaining array
      for (let j = i + 1; j < arr.length; j++) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [targetIndex, j],
          description: `Comparing ${arr[targetIndex]} and ${arr[j]} to find ${isMinMode ? 'minimum' : 'maximum'}`,
        })

        if (isMinMode ? arr[j] < arr[targetIndex] : arr[j] > arr[targetIndex]) {
          targetIndex = j
        }
      }

      // Swap if target is not at current position
      if (targetIndex !== i) {
        ;[arr[i], arr[targetIndex]] = [arr[targetIndex], arr[i]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [i, targetIndex],
          description: `Swapping ${isMinMode ? 'minimum' : 'maximum'} ${arr[targetIndex]} with ${arr[i]}`,
        })
      }
    }
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

