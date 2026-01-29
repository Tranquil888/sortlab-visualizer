import type { SortStep, ShakerSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Shaker Sort (Cocktail Sort): Bidirectional bubble sort that sorts in both
 * directions - left to right, then right to left.
 */
export function shakerSort(array: number[], config?: ShakerSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { direction: 'ascending', earlyExit: true }
  const { direction, earlyExit } = cfg

  const compare = (a: number, b: number) => 
    direction === 'ascending' ? a > b : a < b

  let swapped = true
  let start = 0
  let end = arr.length - 1

  while (swapped) {
    swapped = false

    // Forward pass (left to right)
    for (let i = start; i < end; i++) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [i, i + 1],
        description: `Comparing ${arr[i]} and ${arr[i + 1]} (forward pass)`,
      })

      if (compare(arr[i], arr[i + 1])) {
        ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
        swapped = true
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [i, i + 1],
          description: `Swapping ${arr[i + 1]} and ${arr[i]}`,
        })
      }
    }

    if (!swapped && earlyExit) break
    
    swapped = false
    end--

    // Backward pass (right to left)
    for (let i = end - 1; i >= start; i--) {
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [i, i + 1],
        description: `Comparing ${arr[i]} and ${arr[i + 1]} (backward pass)`,
      })

      if (compare(arr[i], arr[i + 1])) {
        ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]
        swapped = true
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [i, i + 1],
          description: `Swapping ${arr[i + 1]} and ${arr[i]}`,
        })
      }
    }

    // Early exit if no swaps occurred in this full pass (forward + backward)
    if (!swapped && earlyExit) break

    start++
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

