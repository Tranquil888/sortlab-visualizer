import type { SortStep, InsertionSortConfig } from './types'
import { addSoundToSteps, getMaxValueFromSteps } from '../utils/soundDataGenerator'

/**
 * Insertion Sort: Builds the sorted array one item at a time by inserting
 * each element into its correct position in the sorted portion.
 */
export function insertionSort(array: number[], config?: InsertionSortConfig): SortStep[] {
  const steps: SortStep[] = []
  const arr = [...array]
  
  // Use provided config or defaults
  const cfg = config || { search: 'linear', writeStrategy: 'swap' }
  const { search, writeStrategy } = cfg

  // Binary search helper function
  function binarySearch(key: number, start: number, end: number): number {
    let left = start
    let right = end

    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      
      steps.push({
        array: [...arr],
        action: 'compare',
        indices: [mid, start - 1],
        description: `Binary search: comparing ${arr[mid]} with key ${key}`,
      })

      if (arr[mid] === key) {
        return mid
      } else if (arr[mid] < key) {
        left = mid + 1
      } else {
        right = mid - 1
      }
    }

    return left
  }

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i]
    let insertPos = i

    if (search === 'binary') {
      // Use binary search to find insertion position
      insertPos = binarySearch(key, 0, i - 1)
    }

    if (writeStrategy === 'shift') {
      // Shift strategy: save element, shift array right, place element
      let j = i - 1

      // Shift elements to make space
      while (j >= insertPos) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [j, i],
          description: `Comparing ${arr[j]} and key ${key}`,
        })

        arr[j + 1] = arr[j]
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [j, j + 1],
          description: `Shifting ${arr[j + 1]} to position ${j + 1}`,
        })
        j--
      }

      // Insert key at correct position
      if (insertPos !== i) {
        arr[insertPos] = key
        steps.push({
          array: [...arr],
          action: 'move',
          indices: [i, insertPos],
          description: `Inserting ${key} at position ${insertPos}`,
        })
      }
    } else {
      // Swap strategy: repeatedly swap backward (standard visualization)
      let j = i - 1

      while (j >= 0 && arr[j] > key) {
        steps.push({
          array: [...arr],
          action: 'compare',
          indices: [j, i],
          description: `Comparing ${arr[j]} and ${key}`,
        })

        // Swap backward
        ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        steps.push({
          array: [...arr],
          action: 'swap',
          indices: [j, j + 1],
          description: `Swapping ${arr[j + 1]} and ${arr[j]}`,
        })
        j--
      }
    }
  }

  // Add sound data to all steps
  const maxValue = getMaxValueFromSteps(steps)
  return addSoundToSteps(steps, maxValue)
}

