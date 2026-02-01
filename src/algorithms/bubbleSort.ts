import type { SortStep, BubbleSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Bubble Sort: Repeatedly steps through the list, compares adjacent elements
 * and swaps them if they are in the wrong order.
 */
export function bubbleSort(array: number[], config?: BubbleSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array] // Clone to avoid mutation
  
  // Use provided config or defaults
  const cfg = config || { direction: 'ascending', earlyExit: true }
  const { direction, earlyExit } = cfg

  const compare = (a: number, b: number) => 
    direction === 'ascending' ? a > b : a < b

  for (let i = 0; i < arr.length; i++) {
    let swapped = false
    
    for (let j = 0; j < arr.length - i - 1; j++) {
      // Compare step
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [j, j + 1],
        description: `Comparing ${arr[j]} and ${arr[j + 1]}`,
      })

      if (compare(arr[j], arr[j + 1])) {
        // Swap step
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        swapped = true
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [j, j + 1],
          description: `Swapping ${arr[j + 1]} and ${arr[j]}`,
        })
      }
    }
    
    // Early exit if no swaps occurred in this pass
    if (earlyExit && !swapped) {
      break
    }
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

